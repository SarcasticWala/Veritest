import { randomUUID } from 'crypto';
import { Job } from 'bullmq';
import type { AgentDefinition, Prisma } from '@prisma/client';
import type { AgentRunJobData } from '@veritest/agent-runtime';
import { ModelGateway } from '@veritest/model-gateway';
import { findingsOutputSchema, testCaseGenerationOutputSchema } from '@veritest/validation';
import { prisma } from '../prisma';
import { ApiContractAnalysisHeuristicProvider } from '../providers/api-contract-analysis.provider';
import { RequirementReviewHeuristicProvider } from '../providers/requirement-review.provider';
import { TestCaseGenerationHeuristicProvider } from '../providers/test-case-generation.provider';

interface AgentHandlerContext {
  job: Job<AgentRunJobData>;
  definition: AgentDefinition;
  tx: Prisma.TransactionClient;
}

type AgentHandler = (ctx: AgentHandlerContext) => Promise<{ usage: Record<string, unknown> }>;

function requireRequirementId(job: Job<AgentRunJobData>): string {
  const requirementId = job.data.input.requirementId as string | undefined;
  if (!requirementId) throw new Error('Job input is missing "requirementId"');
  return requirementId;
}

async function handleRequirementReview({ job, definition, tx }: AgentHandlerContext): Promise<{ usage: Record<string, unknown> }> {
  const requirementId = requireRequirementId(job);
  const requirement = await tx.requirement.findUnique({ where: { id: requirementId } });
  if (!requirement) throw new Error(`Requirement ${requirementId} not found`);

  const gateway = new ModelGateway(new RequirementReviewHeuristicProvider());
  const response = await gateway.run({
    systemPrompt: `Run agent ${job.data.agentKey}@${job.data.agentVersion}`,
    input: {
      requirementId: requirement.id,
      title: requirement.title,
      description: requirement.description,
      acceptanceCriteria: requirement.acceptanceCriteria,
    },
    schema: definition.outputSchema,
  });

  const output = findingsOutputSchema.parse(response.output);

  for (const finding of output.findings) {
    await tx.finding.create({
      data: {
        runId: job.data.runId,
        category: finding.category,
        severity: finding.severity,
        description: finding.description,
        confidence: finding.confidence,
        sourceRefs: finding.sourceRefs,
        reviewStatus: 'draft',
      },
    });
  }

  return { usage: response.usage };
}

async function handleTestCaseGeneration({ job, definition, tx }: AgentHandlerContext): Promise<{ usage: Record<string, unknown> }> {
  const requirementId = requireRequirementId(job);
  const requirement = await tx.requirement.findUnique({ where: { id: requirementId } });
  if (!requirement) throw new Error(`Requirement ${requirementId} not found`);

  const gateway = new ModelGateway(new TestCaseGenerationHeuristicProvider());
  const response = await gateway.run({
    systemPrompt: `Run agent ${job.data.agentKey}@${job.data.agentVersion}`,
    input: {
      requirementId: requirement.id,
      title: requirement.title,
      description: requirement.description,
      acceptanceCriteria: requirement.acceptanceCriteria,
    },
    schema: definition.outputSchema,
  });

  const output = testCaseGenerationOutputSchema.parse(response.output);

  for (const testCase of output.testCases) {
    const testCaseId = randomUUID();
    await tx.testCase.create({
      data: {
        id: testCaseId,
        projectId: job.data.projectId,
        title: testCase.title,
        preconditions: testCase.preconditions,
        steps: testCase.steps,
        expectedResults: testCase.expectedResults,
        priority: testCase.priority,
        status: 'draft',
      },
    });
    await tx.traceLink.create({
      data: {
        sourceType: 'requirement',
        sourceId: requirement.id,
        targetType: 'test_case',
        targetId: testCaseId,
        relationship: 'derived_from',
      },
    });
  }

  return { usage: response.usage };
}

async function handleApiContractAnalysis({ job, definition, tx }: AgentHandlerContext): Promise<{ usage: Record<string, unknown> }> {
  const { specTitle, spec, previousSpec } = job.data.input as {
    specTitle?: string;
    spec?: Record<string, unknown>;
    previousSpec?: Record<string, unknown> | null;
  };
  if (!specTitle || !spec) throw new Error('Job input is missing "specTitle" and/or "spec"');

  const gateway = new ModelGateway(new ApiContractAnalysisHeuristicProvider());
  const response = await gateway.run({
    systemPrompt: `Run agent ${job.data.agentKey}@${job.data.agentVersion}`,
    input: { specTitle, spec, previousSpec: previousSpec ?? null },
    schema: definition.outputSchema,
  });

  const output = findingsOutputSchema.parse(response.output);

  for (const finding of output.findings) {
    await tx.finding.create({
      data: {
        runId: job.data.runId,
        category: finding.category,
        severity: finding.severity,
        description: finding.description,
        confidence: finding.confidence,
        sourceRefs: finding.sourceRefs,
        reviewStatus: 'draft',
      },
    });
  }

  return { usage: response.usage };
}

/**
 * Step 4–9 of the TRD's agent-run workflow, generalized across agent keys (TRD: "the same 8-step
 * workflow runs for all 44 agents — only the loaded definition/tools change"): load the agent
 * definition, dispatch to that agent's handler (which loads its own context, runs the — currently
 * heuristic, swappable — model step, validates output, and stages its domain writes), then commit
 * the domain writes plus the run/step completion atomically and flip the run to needs_review.
 * Add a new entry to HANDLERS as each further agent key is built.
 */
const HANDLERS: Record<string, AgentHandler> = {
  requirement_review: handleRequirementReview,
  test_case_generation: handleTestCaseGeneration,
  api_contract_analysis: handleApiContractAnalysis,
};

export async function processAgentRun(job: Job<AgentRunJobData>): Promise<{ ok: true; runId: string }> {
  const { runId, agentKey } = job.data;
  let stepId: string | undefined;

  try {
    const definition = await prisma.agentDefinition.findUnique({ where: { key: agentKey } });
    if (!definition) throw new Error(`Agent definition "${agentKey}" not found`);

    const handler = HANDLERS[agentKey];
    if (!handler) throw new Error(`No worker handler registered for agent "${agentKey}"`);

    await prisma.agentRun.update({
      where: { id: runId },
      data: { status: 'running', startedAt: new Date() },
    });

    const step = await prisma.agentRunStep.create({
      data: { runId, stepKey: 'heuristic_review', status: 'running', attempt: job.attemptsMade + 1 },
    });
    stepId = step.id;

    await prisma.$transaction(async (tx) => {
      const { usage } = await handler({ job, definition, tx });
      await tx.agentRunStep.update({ where: { id: step.id }, data: { status: 'completed' } });
      await tx.agentRun.update({
        where: { id: runId },
        data: { status: 'needs_review', finishedAt: new Date(), usage: usage as Prisma.InputJsonValue },
      });
    });

    return { ok: true, runId };
  } catch (err) {
    if (stepId) {
      await prisma.agentRunStep.update({ where: { id: stepId }, data: { status: 'failed', error: String(err) } });
    }
    await prisma.agentRun.update({
      where: { id: runId },
      data: { status: 'failed', finishedAt: new Date() },
    });
    throw err; // rethrow so the Worker's 'failed' event/logging in apps/worker/src/main.ts still fires
  }
}

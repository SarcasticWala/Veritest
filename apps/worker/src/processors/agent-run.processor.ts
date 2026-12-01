import { Job } from 'bullmq';
import type { AgentRunJobData } from '@veritest/agent-runtime';
import { ModelGateway } from '@veritest/model-gateway';
import { requirementReviewOutputSchema } from '@veritest/validation';
import { prisma } from '../prisma';
import { RequirementReviewHeuristicProvider } from '../providers/requirement-review.provider';

/**
 * Step 4–9 of the TRD's agent-run workflow for the `requirement_review` agent: load the agent
 * definition and target requirement, run the (currently heuristic, swappable) model step, validate
 * its output against the agent's output schema, persist Finding rows, and flip the run to
 * needs_review for human sign-off. Other agent keys land their own pipelines as they're built.
 */
export async function processAgentRun(job: Job<AgentRunJobData>): Promise<{ ok: true; runId: string }> {
  const { runId, agentKey } = job.data;
  let stepId: string | undefined;

  try {
    const definition = await prisma.agentDefinition.findUnique({ where: { key: agentKey } });
    if (!definition) throw new Error(`Agent definition "${agentKey}" not found`);

    const requirementId = job.data.input.requirementId as string | undefined;
    if (!requirementId) throw new Error('Job input is missing "requirementId"');

    const requirement = await prisma.requirement.findUnique({ where: { id: requirementId } });
    if (!requirement) throw new Error(`Requirement ${requirementId} not found`);

    await prisma.agentRun.update({
      where: { id: runId },
      data: { status: 'running', startedAt: new Date() },
    });

    const step = await prisma.agentRunStep.create({
      data: { runId, stepKey: 'heuristic_review', status: 'running', attempt: job.attemptsMade + 1 },
    });
    stepId = step.id;

    const gateway = new ModelGateway(new RequirementReviewHeuristicProvider());
    const response = await gateway.run({
      systemPrompt: `Run agent ${agentKey}@${job.data.agentVersion}`,
      input: {
        requirementId: requirement.id,
        title: requirement.title,
        description: requirement.description,
        acceptanceCriteria: requirement.acceptanceCriteria,
      },
      schema: definition.outputSchema,
    });

    const output = requirementReviewOutputSchema.parse(response.output);

    await prisma.$transaction([
      ...output.findings.map((finding) =>
        prisma.finding.create({
          data: {
            runId,
            category: finding.category,
            severity: finding.severity,
            description: finding.description,
            confidence: finding.confidence,
            sourceRefs: finding.sourceRefs,
            reviewStatus: 'draft',
          },
        }),
      ),
      prisma.agentRunStep.update({ where: { id: step.id }, data: { status: 'completed' } }),
      prisma.agentRun.update({
        where: { id: runId },
        data: { status: 'needs_review', finishedAt: new Date(), usage: response.usage },
      }),
    ]);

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

import { Job } from 'bullmq';
import { createModelGateway } from '@veritest/model-gateway';

export interface AgentRunJobData {
  runId: string;
  agentKey: string;
  agentVersion: string;
  projectId: string;
  input: Record<string, unknown>;
}

/**
 * Step 4–9 of the TRD's agent-run workflow: load the agent definition, retrieve project-scoped
 * context, call the model gateway, validate output, persist, flip run state to needs_review.
 * This scaffold only wires the model-gateway call with the local stub provider — retrieval,
 * schema validation and persistence land per-agent as each of the 44 capabilities is built.
 */
export async function processAgentRun(job: Job<AgentRunJobData>): Promise<{ ok: true; runId: string }> {
  const gateway = createModelGateway(process.env.MODEL_GATEWAY_PROVIDER ?? 'local');

  await gateway.run({
    systemPrompt: `Run agent ${job.data.agentKey}@${job.data.agentVersion}`,
    input: job.data.input,
    schema: {},
  });

  // TODO: validate output against the agent's schema, persist Finding/TestCase/etc. records,
  // and set AgentRun.status = needs_review (see prisma/schema.prisma).
  return { ok: true, runId: job.data.runId };
}

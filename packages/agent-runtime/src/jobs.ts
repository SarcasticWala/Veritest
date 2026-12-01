// Shared BullMQ job payload — both the API's producer (apps/api/.../agent-run.queue.ts) and the
// worker's consumer (apps/worker/.../agent-run.processor.ts) import this one type instead of
// each defining their own copy.
export interface AgentRunJobData {
  runId: string;
  agentKey: string;
  agentVersion: string;
  projectId: string;
  input: Record<string, unknown>;
}

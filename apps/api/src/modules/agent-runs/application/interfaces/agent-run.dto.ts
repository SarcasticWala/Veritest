export interface CreateAgentRunInput {
  projectId: string;
  initiatedBy: string;
  agentId: string;
  agentVersion: string;
  input: Record<string, unknown>;
  idempotencyKey: string;
}

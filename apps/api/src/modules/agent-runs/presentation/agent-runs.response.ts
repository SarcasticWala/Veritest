import { AgentRun, AgentRunStepSummary } from '../domain/entities/agent-run.entity';

export class AgentRunResponse {
  id!: string;
  projectId!: string;
  agentId!: string;
  agentVersion!: string;
  status!: string;
  initiatedBy!: string;
  startedAt?: string | null;
  finishedAt?: string | null;
  usage!: Record<string, unknown>;
  steps!: AgentRunStepSummary[];

  static fromDomain(run: AgentRun): AgentRunResponse {
    const response = new AgentRunResponse();
    response.id = run.id;
    response.projectId = run.projectId;
    response.agentId = run.agentId;
    response.agentVersion = run.agentVersion;
    response.status = run.status;
    response.initiatedBy = run.initiatedBy;
    response.startedAt = run.startedAt ? run.startedAt.toISOString() : null;
    response.finishedAt = run.finishedAt ? run.finishedAt.toISOString() : null;
    response.usage = run.usage;
    response.steps = run.steps;
    return response;
  }
}

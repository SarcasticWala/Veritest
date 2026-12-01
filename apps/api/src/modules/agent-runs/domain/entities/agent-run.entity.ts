export type RunStatus = 'queued' | 'running' | 'succeeded' | 'failed' | 'cancelled' | 'needs_review';

export interface AgentRunStepSummary {
  id: string;
  stepKey: string;
  status: string;
  attempt: number;
  error?: string | null;
}

/** Domain entity — no Prisma/Nest imports. Status transitions after creation belong to the worker. */
export class AgentRun {
  constructor(
    public readonly id: string,
    public readonly projectId: string,
    public readonly agentId: string,
    public readonly agentVersion: string,
    public readonly status: RunStatus,
    public readonly initiatedBy: string,
    public readonly usage: Record<string, unknown>,
    public readonly steps: AgentRunStepSummary[] = [],
    public readonly startedAt?: Date | null,
    public readonly finishedAt?: Date | null,
  ) {}
}

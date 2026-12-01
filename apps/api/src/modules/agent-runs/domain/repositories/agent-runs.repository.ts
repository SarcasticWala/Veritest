import { AgentRun } from '../entities/agent-run.entity';

export const AGENTRUNS_REPOSITORY = Symbol('AGENTRUNS_REPOSITORY');

export interface AgentRunFilter {
  projectId?: string;
}

/**
 * Port the application layer depends on. Status transitions after creation (running /
 * needs_review / failed) are owned by the worker via its own Prisma client, so this port only
 * needs create/read.
 */
export interface AgentRunsRepository {
  findById(id: string): Promise<AgentRun | null>;
  list(filter?: AgentRunFilter): Promise<AgentRun[]>;
  create(run: AgentRun): Promise<AgentRun>;
}

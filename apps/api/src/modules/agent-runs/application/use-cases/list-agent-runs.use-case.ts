import { Inject, Injectable } from '@nestjs/common';
import { AgentRun } from '../../domain/entities/agent-run.entity';
import { AGENTRUNS_REPOSITORY, AgentRunFilter, AgentRunsRepository } from '../../domain/repositories/agent-runs.repository';

@Injectable()
export class ListAgentRunsUseCase {
  constructor(@Inject(AGENTRUNS_REPOSITORY) private readonly repo: AgentRunsRepository) {}

  async execute(filter?: AgentRunFilter): Promise<AgentRun[]> {
    return this.repo.list(filter);
  }
}

import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AgentRun } from '../../domain/entities/agent-run.entity';
import { AGENTRUNS_REPOSITORY, AgentRunsRepository } from '../../domain/repositories/agent-runs.repository';

@Injectable()
export class GetAgentRunUseCase {
  constructor(@Inject(AGENTRUNS_REPOSITORY) private readonly repo: AgentRunsRepository) {}

  async execute(id: string): Promise<AgentRun> {
    const found = await this.repo.findById(id);
    if (!found) throw new NotFoundException(`Agent run ${id} not found`);
    return found;
  }
}

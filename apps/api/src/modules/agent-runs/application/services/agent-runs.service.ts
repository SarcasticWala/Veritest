// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { AGENTRUNS_REPOSITORY, AgentRunsRepository } from '../../domain/repositories/agent-runs.repository';

@Injectable()
export class AgentRunsService {
  constructor(@Inject(AGENTRUNS_REPOSITORY) private readonly repo: AgentRunsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}

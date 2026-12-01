import { Inject, Injectable } from '@nestjs/common';
import { AgentDefinition } from '../../domain/entities/agent-definition.entity';
import {
  AGENT_DEFINITION_REPOSITORY,
  AgentDefinitionFilter,
  AgentDefinitionRepository,
} from '../../domain/repositories/agent-definition.repository';

@Injectable()
export class ListAgentsUseCase {
  constructor(
    @Inject(AGENT_DEFINITION_REPOSITORY) private readonly repo: AgentDefinitionRepository,
  ) {}

  async execute(filter?: AgentDefinitionFilter): Promise<AgentDefinition[]> {
    return this.repo.list(filter);
  }
}

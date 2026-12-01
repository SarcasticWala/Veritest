import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AgentDefinition } from '../../domain/entities/agent-definition.entity';
import {
  AGENT_DEFINITION_REPOSITORY,
  AgentDefinitionRepository,
} from '../../domain/repositories/agent-definition.repository';

@Injectable()
export class GetAgentUseCase {
  constructor(
    @Inject(AGENT_DEFINITION_REPOSITORY) private readonly repo: AgentDefinitionRepository,
  ) {}

  async execute(id: string): Promise<AgentDefinition> {
    const found = await this.repo.findById(id);
    if (!found) throw new NotFoundException(`Agent definition ${id} not found`);
    return found;
  }
}

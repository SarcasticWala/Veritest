import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AgentDefinition } from '../../domain/entities/agent-definition.entity';
import {
  AGENT_DEFINITION_REPOSITORY,
  AgentDefinitionRepository,
} from '../../domain/repositories/agent-definition.repository';
import { assertCanEnable } from '../../domain/rules/agent-enablement.rules';
import { UpdateAgentDefinitionInput } from '../interfaces/agent-definition.dto';

@Injectable()
export class UpdateAgentUseCase {
  constructor(
    @Inject(AGENT_DEFINITION_REPOSITORY) private readonly repo: AgentDefinitionRepository,
  ) {}

  async execute(id: string, input: UpdateAgentDefinitionInput, hasPassedEvaluation = false): Promise<AgentDefinition> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Agent definition ${id} not found`);

    if (input.enabled) {
      assertCanEnable(existing, hasPassedEvaluation);
    }

    return this.repo.update(id, input);
  }
}

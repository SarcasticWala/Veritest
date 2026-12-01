import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { AgentDefinition } from '../../domain/entities/agent-definition.entity';
import {
  AGENT_DEFINITION_REPOSITORY,
  AgentDefinitionRepository,
} from '../../domain/repositories/agent-definition.repository';
import { CreateAgentDefinitionInput } from '../interfaces/agent-definition.dto';

@Injectable()
export class CreateAgentUseCase {
  constructor(
    @Inject(AGENT_DEFINITION_REPOSITORY) private readonly repo: AgentDefinitionRepository,
  ) {}

  async execute(input: CreateAgentDefinitionInput): Promise<AgentDefinition> {
    const definition = new AgentDefinition(
      randomUUID(),
      input.key,
      input.name,
      input.version,
      input.domain,
      input.wave,
      input.inputSchema,
      input.outputSchema,
      input.allowedTools,
      input.modelPolicy,
      false,
    );
    return this.repo.create(definition);
  }
}

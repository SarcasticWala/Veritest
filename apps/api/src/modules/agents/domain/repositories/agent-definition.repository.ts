import { AgentDefinition, AgentDomainName, AgentWave } from '../entities/agent-definition.entity';

export const AGENT_DEFINITION_REPOSITORY = Symbol('AGENT_DEFINITION_REPOSITORY');

export interface AgentDefinitionFilter {
  domain?: AgentDomainName;
  wave?: AgentWave;
  enabledOnly?: boolean;
}

/** Port the application layer depends on; infrastructure provides the Prisma-backed adapter. */
export interface AgentDefinitionRepository {
  findById(id: string): Promise<AgentDefinition | null>;
  findByKey(key: string): Promise<AgentDefinition | null>;
  list(filter?: AgentDefinitionFilter): Promise<AgentDefinition[]>;
  create(definition: AgentDefinition): Promise<AgentDefinition>;
  update(id: string, patch: Partial<AgentDefinition>): Promise<AgentDefinition>;
}

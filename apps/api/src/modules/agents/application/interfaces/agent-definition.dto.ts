import { AgentDomainName, AgentWave } from '../../domain/entities/agent-definition.entity';

export interface CreateAgentDefinitionInput {
  key: string;
  name: string;
  version: string;
  domain: AgentDomainName;
  wave: AgentWave;
  inputSchema: unknown;
  outputSchema: unknown;
  allowedTools: string[];
  modelPolicy: Record<string, unknown>;
}

export interface UpdateAgentDefinitionInput {
  name?: string;
  version?: string;
  enabled?: boolean;
  modelPolicy?: Record<string, unknown>;
}

import { AgentDefinition } from '../domain/entities/agent-definition.entity';

export class AgentResponse {
  id!: string;
  key!: string;
  name!: string;
  version!: string;
  domain!: string;
  wave!: string;
  enabled!: boolean;

  static fromDomain(agent: AgentDefinition): AgentResponse {
    const response = new AgentResponse();
    response.id = agent.id;
    response.key = agent.key;
    response.name = agent.name;
    response.version = agent.version;
    response.domain = agent.domain;
    response.wave = agent.wave;
    response.enabled = agent.enabled;
    return response;
  }
}

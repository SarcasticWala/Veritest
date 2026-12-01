import type { AgentDefinition as PrismaAgentDefinition } from '@prisma/client';
import { AgentDefinition, AgentDomainName, AgentWave } from '../../domain/entities/agent-definition.entity';

export class AgentsMapper {
  static toDomain(record: PrismaAgentDefinition): AgentDefinition {
    return new AgentDefinition(
      record.id,
      record.key,
      record.name,
      record.version,
      record.domain as AgentDomainName,
      record.wave as AgentWave,
      record.inputSchema,
      record.outputSchema,
      Array.isArray(record.tools) ? (record.tools as string[]) : [],
      (record.modelPolicy as Record<string, unknown>) ?? {},
      record.enabled,
    );
  }
}

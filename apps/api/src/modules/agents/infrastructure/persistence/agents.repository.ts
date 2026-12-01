import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../../../../common/database/prisma.service';
import { AgentDefinition } from '../../domain/entities/agent-definition.entity';
import {
  AgentDefinitionFilter,
  AgentDefinitionRepository,
} from '../../domain/repositories/agent-definition.repository';
import { AgentsMapper } from './agents.mapper';

@Injectable()
export class PrismaAgentDefinitionRepository implements AgentDefinitionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<AgentDefinition | null> {
    const record = await this.prisma.agentDefinition.findUnique({ where: { id } });
    return record ? AgentsMapper.toDomain(record) : null;
  }

  async findByKey(key: string): Promise<AgentDefinition | null> {
    const record = await this.prisma.agentDefinition.findUnique({ where: { key } });
    return record ? AgentsMapper.toDomain(record) : null;
  }

  async list(filter?: AgentDefinitionFilter): Promise<AgentDefinition[]> {
    const records = await this.prisma.agentDefinition.findMany({
      where: {
        domain: filter?.domain,
        wave: filter?.wave,
        enabled: filter?.enabledOnly ? true : undefined,
      },
    });
    return records.map(AgentsMapper.toDomain);
  }

  async create(definition: AgentDefinition): Promise<AgentDefinition> {
    const record = await this.prisma.agentDefinition.create({
      data: {
        id: definition.id,
        key: definition.key,
        name: definition.name,
        version: definition.version,
        domain: definition.domain,
        wave: definition.wave,
        inputSchema: definition.inputSchema as object,
        outputSchema: definition.outputSchema as object,
        tools: definition.allowedTools,
        modelPolicy: definition.modelPolicy as Prisma.InputJsonValue,
        enabled: definition.enabled,
      },
    });
    return AgentsMapper.toDomain(record);
  }

  async update(id: string, patch: Partial<AgentDefinition>): Promise<AgentDefinition> {
    const record = await this.prisma.agentDefinition.update({
      where: { id },
      data: {
        name: patch.name,
        version: patch.version,
        enabled: patch.enabled,
        modelPolicy: patch.modelPolicy as Prisma.InputJsonValue | undefined,
      },
    });
    return AgentsMapper.toDomain(record);
  }
}

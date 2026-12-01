import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../../../../common/database/prisma.service';
import { AgentRun } from '../../domain/entities/agent-run.entity';
import { AgentRunFilter, AgentRunsRepository } from '../../domain/repositories/agent-runs.repository';
import { AgentRunsMapper } from './agent-runs.mapper';

@Injectable()
export class PrismaAgentRunsRepository implements AgentRunsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<AgentRun | null> {
    const record = await this.prisma.agentRun.findUnique({ where: { id }, include: { steps: true } });
    return record ? AgentRunsMapper.toDomain(record) : null;
  }

  async list(filter?: AgentRunFilter): Promise<AgentRun[]> {
    const records = await this.prisma.agentRun.findMany({
      where: { projectId: filter?.projectId },
      include: { steps: true },
    });
    return records.map(AgentRunsMapper.toDomain);
  }

  async create(run: AgentRun): Promise<AgentRun> {
    const record = await this.prisma.agentRun.create({
      data: {
        id: run.id,
        projectId: run.projectId,
        agentId: run.agentId,
        agentVersion: run.agentVersion,
        status: run.status,
        initiatedBy: run.initiatedBy,
        usage: run.usage as Prisma.InputJsonValue,
      },
    });
    return AgentRunsMapper.toDomain(record);
  }
}

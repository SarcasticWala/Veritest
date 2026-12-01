import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/database/prisma.service';
import { Requirement } from '../../domain/entities/requirement.entity';
import { RequirementFilter, RequirementsRepository } from '../../domain/repositories/requirements.repository';
import { RequirementsMapper } from './requirements.mapper';

@Injectable()
export class PrismaRequirementsRepository implements RequirementsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Requirement | null> {
    const record = await this.prisma.requirement.findUnique({ where: { id } });
    return record ? RequirementsMapper.toDomain(record) : null;
  }

  async list(filter?: RequirementFilter): Promise<Requirement[]> {
    const records = await this.prisma.requirement.findMany({
      where: { projectId: filter?.projectId },
    });
    return records.map(RequirementsMapper.toDomain);
  }

  async create(requirement: Requirement): Promise<Requirement> {
    const record = await this.prisma.requirement.create({
      data: {
        id: requirement.id,
        projectId: requirement.projectId,
        externalKey: requirement.externalKey ?? undefined,
        title: requirement.title,
        description: requirement.description,
        acceptanceCriteria: requirement.acceptanceCriteria ?? undefined,
        version: requirement.version,
        status: requirement.status,
      },
    });
    return RequirementsMapper.toDomain(record);
  }
}

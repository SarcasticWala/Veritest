import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/database/prisma.service';
import { Finding } from '../../domain/entities/finding.entity';
import {
  FindingFilter,
  FindingsRepository,
  UpdateFindingReviewStatusPatch,
} from '../../domain/repositories/findings.repository';
import { FindingsMapper } from './findings.mapper';

@Injectable()
export class PrismaFindingsRepository implements FindingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Finding | null> {
    const record = await this.prisma.finding.findUnique({ where: { id } });
    return record ? FindingsMapper.toDomain(record) : null;
  }

  async list(filter?: FindingFilter): Promise<Finding[]> {
    const records = await this.prisma.finding.findMany({
      where: { runId: filter?.runId, category: filter?.category },
    });
    return records.map(FindingsMapper.toDomain);
  }

  async updateReviewStatus(id: string, patch: UpdateFindingReviewStatusPatch): Promise<Finding> {
    const record = await this.prisma.finding.update({
      where: { id },
      data: {
        reviewStatus: patch.reviewStatus,
        description: patch.description,
        severity: patch.severity,
      },
    });
    return FindingsMapper.toDomain(record);
  }
}

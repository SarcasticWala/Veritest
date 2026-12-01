import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/database/prisma.service';
import { TestCase, TestCaseStatus } from '../../domain/entities/test-case.entity';
import { TestCaseFilter, TestCasesRepository } from '../../domain/repositories/test-cases.repository';
import { TestCasesMapper } from './test-cases.mapper';

const TRACE_LINK_INCLUDE = { traceLinks: { where: { sourceType: 'requirement' as const } } };

@Injectable()
export class PrismaTestCasesRepository implements TestCasesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<TestCase | null> {
    const record = await this.prisma.testCase.findUnique({ where: { id }, include: TRACE_LINK_INCLUDE });
    return record ? TestCasesMapper.toDomain(record) : null;
  }

  async list(filter?: TestCaseFilter): Promise<TestCase[]> {
    const records = await this.prisma.testCase.findMany({
      where: {
        projectId: filter?.projectId,
        traceLinks: filter?.requirementId
          ? { some: { sourceType: 'requirement', sourceId: filter.requirementId } }
          : undefined,
      },
      include: TRACE_LINK_INCLUDE,
    });
    return records.map(TestCasesMapper.toDomain);
  }

  async updateStatus(id: string, status: TestCaseStatus): Promise<TestCase> {
    const record = await this.prisma.testCase.update({
      where: { id },
      data: { status },
      include: TRACE_LINK_INCLUDE,
    });
    return TestCasesMapper.toDomain(record);
  }
}

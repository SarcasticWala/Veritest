import type { TestCase as PrismaTestCase, TraceLink } from '@prisma/client';
import { TestCase, TestCaseStatus } from '../../domain/entities/test-case.entity';

type PrismaTestCaseWithTraceLinks = PrismaTestCase & { traceLinks?: TraceLink[] };

export class TestCasesMapper {
  static toDomain(record: PrismaTestCaseWithTraceLinks): TestCase {
    const requirementLink = record.traceLinks?.find((link) => link.sourceType === 'requirement');
    return new TestCase(
      record.id,
      record.projectId,
      record.title,
      Array.isArray(record.steps) ? (record.steps as string[]) : [],
      Array.isArray(record.expectedResults) ? (record.expectedResults as string[]) : [],
      record.priority as 'low' | 'medium' | 'high',
      record.status as TestCaseStatus,
      record.externalKey,
      record.preconditions,
      requirementLink?.sourceId ?? null,
    );
  }
}

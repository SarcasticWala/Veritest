import type { Finding as PrismaFinding } from '@prisma/client';
import { EvidenceRef, Finding, ReviewStatus } from '../../domain/entities/finding.entity';

export class FindingsMapper {
  static toDomain(record: PrismaFinding): Finding {
    return new Finding(
      record.id,
      record.runId,
      record.category,
      record.description,
      Array.isArray(record.sourceRefs) ? (record.sourceRefs as unknown as EvidenceRef[]) : [],
      record.reviewStatus as ReviewStatus,
      record.createdAt,
      record.severity,
      record.confidence,
    );
  }
}

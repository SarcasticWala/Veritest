import type { Requirement as PrismaRequirement } from '@prisma/client';
import { Requirement } from '../../domain/entities/requirement.entity';

export class RequirementsMapper {
  static toDomain(record: PrismaRequirement): Requirement {
    return new Requirement(
      record.id,
      record.projectId,
      record.title,
      record.description,
      record.version,
      record.status,
      record.createdAt,
      record.externalKey,
      record.acceptanceCriteria,
    );
  }
}

import { Finding, ReviewStatus } from '../entities/finding.entity';

export const FINDINGS_REPOSITORY = Symbol('FINDINGS_REPOSITORY');

export interface FindingFilter {
  runId?: string;
  category?: string;
}

export interface UpdateFindingReviewStatusPatch {
  reviewStatus: ReviewStatus;
  description?: string;
  severity?: string;
}

/**
 * Port the application layer depends on. Findings are written only by the worker's own Prisma
 * client during agent execution (TRD Section 2) — this port intentionally has no create(); adding
 * one here would be dead code, since the Nest API process never creates a Finding directly.
 */
export interface FindingsRepository {
  findById(id: string): Promise<Finding | null>;
  list(filter?: FindingFilter): Promise<Finding[]>;
  updateReviewStatus(id: string, patch: UpdateFindingReviewStatusPatch): Promise<Finding>;
}

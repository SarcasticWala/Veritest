import { ReviewStatus } from '../entities/finding.entity';

const ALLOWED_TRANSITIONS: Record<ReviewStatus, ReviewStatus[]> = {
  draft: ['approved', 'rejected', 'edited'],
  edited: ['approved', 'rejected'],
  approved: [],
  rejected: [],
  superseded: [],
};

/** A finding's review status only ever moves forward through this graph — never silently back to draft. */
export function assertValidTransition(current: ReviewStatus, next: ReviewStatus): void {
  if (!ALLOWED_TRANSITIONS[current].includes(next)) {
    throw new Error(`Finding cannot transition from "${current}" to "${next}".`);
  }
}

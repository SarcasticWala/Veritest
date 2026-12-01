import { TestCaseStatus } from '../entities/test-case.entity';

const ALLOWED_TRANSITIONS: Record<TestCaseStatus, TestCaseStatus[]> = {
  draft: ['approved', 'rejected', 'edited'],
  edited: ['approved', 'rejected'],
  approved: [],
  rejected: [],
};

/** A test case's status only ever moves forward through this graph — mirrors Finding's review rule. */
export function assertValidTestCaseTransition(current: TestCaseStatus, next: TestCaseStatus): void {
  if (!ALLOWED_TRANSITIONS[current].includes(next)) {
    throw new Error(`Test case cannot transition from "${current}" to "${next}".`);
  }
}

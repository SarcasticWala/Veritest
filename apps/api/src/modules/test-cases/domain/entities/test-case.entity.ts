export type TestCaseStatus = 'draft' | 'approved' | 'rejected' | 'edited';

/** Domain entity — no Prisma/Nest imports. Trace links to its source requirement live outside
 * this entity, in the TraceLink table, and are attached by the repository/mapper on read. */
export class TestCase {
  constructor(
    public readonly id: string,
    public readonly projectId: string,
    public readonly title: string,
    public readonly steps: string[],
    public readonly expectedResults: string[],
    public readonly priority: 'low' | 'medium' | 'high',
    public readonly status: TestCaseStatus,
    public readonly externalKey?: string | null,
    public readonly preconditions?: string | null,
    public readonly requirementId?: string | null,
  ) {}
}

export type ReviewStatus = 'draft' | 'approved' | 'rejected' | 'edited' | 'superseded';

export interface EvidenceRef {
  sourceId: string;
  locator: string;
}

/** Domain entity — no Prisma/Nest imports. Shared across API/code/requirement findings (category discriminates). */
export class Finding {
  constructor(
    public readonly id: string,
    public readonly runId: string,
    public readonly category: string,
    public readonly description: string,
    public readonly sourceRefs: EvidenceRef[],
    public readonly reviewStatus: ReviewStatus,
    public readonly createdAt: Date,
    public readonly severity?: string | null,
    public readonly confidence?: number | null,
  ) {}
}

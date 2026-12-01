/** Domain entity — no Prisma/Nest imports. */
export class Requirement {
  constructor(
    public readonly id: string,
    public readonly projectId: string,
    public readonly title: string,
    public readonly description: string,
    public readonly version: number,
    public readonly status: string,
    public readonly createdAt: Date,
    public readonly externalKey?: string | null,
    public readonly acceptanceCriteria?: string | null,
  ) {}
}

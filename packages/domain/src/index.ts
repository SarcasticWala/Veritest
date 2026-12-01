// Domain models and business rules shared across apps/api, apps/worker.
// Intentionally framework-free (no Nest/Prisma imports) so it can be unit-tested in isolation.

export type Wave = 'mvp' | 'phase2' | 'phase3';

export type AgentDomainName =
  | 'requirements'
  | 'test_design'
  | 'api'
  | 'automation'
  | 'execution'
  | 'defects'
  | 'release'
  | 'specialist';

export interface EvidenceRef {
  sourceId: string;
  locator: string;
}

/** A finding is never confident without at least one evidence reference, or an explicit "unknown" marker. */
export function isEvidenceBacked(evidence: EvidenceRef[], explicitlyUnknown: boolean): boolean {
  return explicitlyUnknown || evidence.length > 0;
}

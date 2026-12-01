// @generated-by scaffold-modules.mjs
// Shared Finding table across API/code/requirement findings — do not split per domain (TRD correction).
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const FINDINGS_REPOSITORY = Symbol('FINDINGS_REPOSITORY');

export interface FindingsRepository {
  list(): Promise<unknown[]>;
}

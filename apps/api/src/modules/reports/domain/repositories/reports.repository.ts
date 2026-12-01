// @generated-by scaffold-modules.mjs
// Cross-entity QA reporting/aggregation — no dedicated table; reads from the modules above.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const REPORTS_REPOSITORY = Symbol('REPORTS_REPOSITORY');

export interface ReportsRepository {
  list(): Promise<unknown[]>;
}

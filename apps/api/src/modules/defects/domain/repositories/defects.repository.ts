// @generated-by scaffold-modules.mjs
// Defect drafts. Prisma model: DefectDraft.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const DEFECTS_REPOSITORY = Symbol('DEFECTS_REPOSITORY');

export interface DefectsRepository {
  list(): Promise<unknown[]>;
}

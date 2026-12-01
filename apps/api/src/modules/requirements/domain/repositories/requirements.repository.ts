// @generated-by scaffold-modules.mjs
// Requirement storage/review. Prisma model: Requirement.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const REQUIREMENTS_REPOSITORY = Symbol('REQUIREMENTS_REPOSITORY');

export interface RequirementsRepository {
  list(): Promise<unknown[]>;
}

// @generated-by scaffold-modules.mjs
// Project + membership. Prisma model: Project / ProjectMember.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const PROJECTS_REPOSITORY = Symbol('PROJECTS_REPOSITORY');

export interface ProjectsRepository {
  list(): Promise<unknown[]>;
}

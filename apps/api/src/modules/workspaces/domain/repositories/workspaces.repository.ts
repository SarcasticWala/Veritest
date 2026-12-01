// @generated-by scaffold-modules.mjs
// Workspace + membership. Prisma model: Workspace / WorkspaceMember.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const WORKSPACES_REPOSITORY = Symbol('WORKSPACES_REPOSITORY');

export interface WorkspacesRepository {
  list(): Promise<unknown[]>;
}

// @generated-by scaffold-modules.mjs
// Workflow definitions chaining agents. Prisma model: WorkflowDefinition.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const WORKFLOWS_REPOSITORY = Symbol('WORKFLOWS_REPOSITORY');

export interface WorkflowsRepository {
  list(): Promise<unknown[]>;
}

// @generated-by scaffold-modules.mjs
// Imported/connected execution runs. Prisma model: ExecutionRun / TestResult.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const EXECUTIONS_REPOSITORY = Symbol('EXECUTIONS_REPOSITORY');

export interface ExecutionsRepository {
  list(): Promise<unknown[]>;
}

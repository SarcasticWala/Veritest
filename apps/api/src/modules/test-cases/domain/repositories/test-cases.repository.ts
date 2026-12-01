// @generated-by scaffold-modules.mjs
// Test case storage. Prisma model: TestCase.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const TESTCASES_REPOSITORY = Symbol('TESTCASES_REPOSITORY');

export interface TestCasesRepository {
  list(): Promise<unknown[]>;
}

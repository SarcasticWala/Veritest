import { TestCase, TestCaseStatus } from '../entities/test-case.entity';

export const TESTCASES_REPOSITORY = Symbol('TESTCASES_REPOSITORY');

export interface TestCaseFilter {
  projectId?: string;
  requirementId?: string;
}

/**
 * Port the application layer depends on. Test cases are written only by the worker's own Prisma
 * client during agent execution (TRD Section 2) — this port intentionally has no create(); adding
 * one here would be dead code, since the Nest API process never creates a TestCase directly.
 */
export interface TestCasesRepository {
  findById(id: string): Promise<TestCase | null>;
  list(filter?: TestCaseFilter): Promise<TestCase[]>;
  updateStatus(id: string, status: TestCaseStatus): Promise<TestCase>;
}

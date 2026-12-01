import { TestCaseStatus } from '../../domain/entities/test-case.entity';

export interface ReviewTestCaseInput {
  status: TestCaseStatus;
}

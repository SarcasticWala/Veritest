import { TestCase } from '../domain/entities/test-case.entity';

export class TestCaseResponse {
  id!: string;
  projectId!: string;
  externalKey?: string | null;
  title!: string;
  preconditions?: string | null;
  steps!: string[];
  expectedResults!: string[];
  priority!: 'low' | 'medium' | 'high';
  status!: string;
  requirementId?: string | null;

  static fromDomain(testCase: TestCase): TestCaseResponse {
    const response = new TestCaseResponse();
    response.id = testCase.id;
    response.projectId = testCase.projectId;
    response.externalKey = testCase.externalKey;
    response.title = testCase.title;
    response.preconditions = testCase.preconditions;
    response.steps = testCase.steps;
    response.expectedResults = testCase.expectedResults;
    response.priority = testCase.priority;
    response.status = testCase.status;
    response.requirementId = testCase.requirementId;
    return response;
  }
}

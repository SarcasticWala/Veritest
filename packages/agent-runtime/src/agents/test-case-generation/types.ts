export interface TestCaseGenerationInput {
  requirementId: string;
  title: string;
  description: string;
  acceptanceCriteria?: string | null;
}

export interface GeneratedTestCase {
  title: string;
  preconditions?: string;
  steps: string[];
  expectedResults: string[];
  priority: 'low' | 'medium' | 'high';
}

export interface TestCaseGenerationOutput {
  testCases: GeneratedTestCase[];
  summary: string;
}

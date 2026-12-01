import { GeneratedTestCase, TestCaseGenerationInput, TestCaseGenerationOutput } from './types';

// Deterministic, rule-based test case generation (same user decision as requirement-review: no
// real model call needed to demo the orchestration pipeline). One test case per acceptance
// criterion line, plus a standing edge-case check — swap in a real ModelProvider later without
// touching orchestration code.
const BULLET_PREFIX = /^[-*•]\s+|^\d+[.)]\s+/;

function splitAcceptanceCriteria(acceptanceCriteria: string): string[] {
  return acceptanceCriteria
    .split(/\r?\n/)
    .map((line) => line.replace(BULLET_PREFIX, '').trim())
    .filter((line) => line.length > 0);
}

export function generateTestCases(input: TestCaseGenerationInput): TestCaseGenerationOutput {
  const testCases: GeneratedTestCase[] = [];
  const criteria = input.acceptanceCriteria ? splitAcceptanceCriteria(input.acceptanceCriteria) : [];

  for (const criterion of criteria) {
    testCases.push({
      title: `Verify: ${criterion}`,
      preconditions: `The system is in its initial state for "${input.title}".`,
      steps: [`Given the system is ready`, `When the behavior described by "${criterion}" is exercised`],
      expectedResults: [criterion],
      priority: 'high',
    });
  }

  testCases.push({
    title: `Boundary/edge case: ${input.title}`,
    preconditions: 'The system is in its initial state.',
    steps: ['Given invalid, empty, or boundary input relevant to this requirement', 'When the action is attempted'],
    expectedResults: ['The system handles the edge case gracefully, without crashing or silent data loss'],
    priority: 'medium',
  });

  if (criteria.length === 0) {
    testCases.unshift({
      title: `Happy path: ${input.title}`,
      preconditions: 'The system is in its initial state.',
      steps: [`Given the context described in "${input.description}"`, 'When the primary action is performed'],
      expectedResults: ['The requirement’s described outcome occurs'],
      priority: 'medium',
    });
  }

  const summary =
    criteria.length === 0
      ? `Generated ${testCases.length} test case(s) from the description alone — no acceptance criteria were provided, so coverage is limited to a happy path and one edge case.`
      : `Generated ${testCases.length} test case(s): one per acceptance criterion, plus one edge-case check.`;

  return { testCases, summary };
}

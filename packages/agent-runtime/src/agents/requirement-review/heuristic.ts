import { RequirementReviewFinding, RequirementReviewInput, RequirementReviewOutput } from './types';

// Deterministic, rule-based requirement review (TRD: no real model call needed to demo the
// orchestration pipeline). Swap in a real ModelProvider later — this stays the shape the real
// agent's output must match either way.
const AMBIGUOUS_TERMS = [
  'etc.',
  'should',
  'might',
  'may',
  'tbd',
  'appropriate',
  'as needed',
  'and/or',
  'reasonable',
  'user-friendly',
  'if possible',
];

const MIN_DESCRIPTION_LENGTH = 40;

function findAmbiguousTerms(text: string): string[] {
  const lower = text.toLowerCase();
  return AMBIGUOUS_TERMS.filter((term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}`, 'i').test(lower);
  });
}

export function analyzeRequirement(input: RequirementReviewInput): RequirementReviewOutput {
  const findings: RequirementReviewFinding[] = [];
  const combinedText = `${input.title} ${input.description}`;
  const descriptionRef = [{ sourceId: input.requirementId, locator: 'description' }];

  for (const term of findAmbiguousTerms(combinedText)) {
    findings.push({
      category: 'ambiguity',
      severity: 'medium',
      description: `Requirement text contains the ambiguous term "${term}", which should be clarified or replaced with a precise, testable statement.`,
      confidence: 0.6,
      sourceRefs: descriptionRef,
    });
  }

  if (!input.acceptanceCriteria || input.acceptanceCriteria.trim().length === 0) {
    findings.push({
      category: 'missing_acceptance_criteria',
      severity: 'high',
      description: 'This requirement has no acceptance criteria, so it cannot be reliably translated into test cases.',
      confidence: 0.9,
      sourceRefs: [{ sourceId: input.requirementId, locator: 'acceptanceCriteria' }],
    });
  }

  const trimmedDescription = input.description.trim();
  if (trimmedDescription.length < MIN_DESCRIPTION_LENGTH) {
    findings.push({
      category: 'insufficient_detail',
      severity: 'medium',
      description: `The requirement description is only ${trimmedDescription.length} characters, which is likely too short to capture enough context for review or test design.`,
      confidence: 0.5,
      sourceRefs: descriptionRef,
    });
  }

  const summary =
    findings.length === 0
      ? 'No issues detected — requirement appears clear and testable.'
      : `Found ${findings.length} issue(s): ${Array.from(new Set(findings.map((f) => f.category))).join(', ')}.`;

  return { findings, summary };
}

import { z } from 'zod';

// Shared Zod schemas — the single source of truth for shapes that cross the wire
// (frontend forms via RTK Query, backend DTOs via Nest's ZodValidationPipe equivalent).

export const findingSchema = z.object({
  findingId: z.string(),
  category: z.string(),
  severity: z.string().optional(),
  description: z.string().min(1),
  confidence: z.number().min(0).max(1).optional(),
  sourceRefs: z
    .array(
      z.object({
        sourceId: z.string(),
        locator: z.string(),
      }),
    )
    .default([]),
  reviewStatus: z.enum(['draft', 'approved', 'rejected', 'edited', 'superseded']).default('draft'),
});

export const agentRunRequestSchema = z.object({
  agentId: z.string(),
  agentVersion: z.string(),
  input: z.record(z.unknown()),
  options: z.record(z.unknown()).optional(),
  idempotencyKey: z.string().min(1),
});

export const requirementSchema = z.object({
  projectId: z.string().min(1),
  externalKey: z.string().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  acceptanceCriteria: z.string().optional(),
  status: z.string().default('draft'),
});

export const reviewFindingRequestSchema = z.object({
  reviewStatus: z.enum(['approved', 'rejected', 'edited']),
  editedDescription: z.string().min(1).optional(),
  editedSeverity: z.string().optional(),
});

export const requirementReviewOutputSchema = z.object({
  findings: z.array(
    z.object({
      category: z.string(),
      severity: z.enum(['low', 'medium', 'high']).optional(),
      description: z.string().min(1),
      confidence: z.number().min(0).max(1).optional(),
      sourceRefs: z.array(z.object({ sourceId: z.string(), locator: z.string() })).default([]),
    }),
  ),
  summary: z.string(),
});

export const testCaseGenerationOutputSchema = z.object({
  testCases: z.array(
    z.object({
      title: z.string().min(1),
      preconditions: z.string().optional(),
      steps: z.array(z.string()).default([]),
      expectedResults: z.array(z.string()).default([]),
      priority: z.enum(['low', 'medium', 'high']).default('medium'),
    }),
  ),
  summary: z.string(),
});

export const reviewTestCaseRequestSchema = z.object({
  status: z.enum(['approved', 'rejected', 'edited']),
});

export type FindingInput = z.infer<typeof findingSchema>;
export type AgentRunRequestInput = z.infer<typeof agentRunRequestSchema>;
export type RequirementInput = z.infer<typeof requirementSchema>;
export type ReviewFindingRequestInput = z.infer<typeof reviewFindingRequestSchema>;
// Generic alias: several agents (requirement review, API contract analysis, …) produce the exact
// same { findings: [...], summary } shape destined for the shared Finding table — reuse one
// schema rather than redefining it per agent.
export const findingsOutputSchema = requirementReviewOutputSchema;

export type RequirementReviewOutputInput = z.infer<typeof requirementReviewOutputSchema>;
export type TestCaseGenerationOutputInput = z.infer<typeof testCaseGenerationOutputSchema>;
export type ReviewTestCaseRequestInput = z.infer<typeof reviewTestCaseRequestSchema>;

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

export type FindingInput = z.infer<typeof findingSchema>;
export type AgentRunRequestInput = z.infer<typeof agentRunRequestSchema>;

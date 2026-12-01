import { z } from 'zod';
import { agentRunRequestSchema } from '@veritest/validation';

// projectId/initiatedBy aren't part of the shared cross-domain agentRunRequestSchema (that schema
// is reused as-is elsewhere), so this presentation layer extends it locally — same convention the
// agents module already uses for its own Zod DTOs.
export const createAgentRunDtoSchema = agentRunRequestSchema.extend({
  projectId: z.string().min(1),
  initiatedBy: z.string().min(1),
});

export type CreateAgentRunDto = z.infer<typeof createAgentRunDtoSchema>;

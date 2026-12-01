import { z } from 'zod';

export const createAgentDtoSchema = z.object({
  key: z.string().min(1),
  name: z.string().min(1),
  version: z.string().min(1),
  domain: z.enum([
    'requirements',
    'test_design',
    'api',
    'automation',
    'execution',
    'defects',
    'release',
    'specialist',
  ]),
  wave: z.enum(['mvp', 'phase2', 'phase3']),
  inputSchema: z.record(z.unknown()),
  outputSchema: z.record(z.unknown()),
  allowedTools: z.array(z.string()).default([]),
  modelPolicy: z.record(z.unknown()).default({}),
});

export const updateAgentDtoSchema = z.object({
  name: z.string().min(1).optional(),
  version: z.string().min(1).optional(),
  enabled: z.boolean().optional(),
  modelPolicy: z.record(z.unknown()).optional(),
});

export type CreateAgentDto = z.infer<typeof createAgentDtoSchema>;
export type UpdateAgentDto = z.infer<typeof updateAgentDtoSchema>;

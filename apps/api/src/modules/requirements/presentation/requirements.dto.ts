import { z } from 'zod';

export const createRequirementDtoSchema = z.object({
  projectId: z.string().min(1),
  externalKey: z.string().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  acceptanceCriteria: z.string().optional(),
  status: z.string().optional(),
});

export type CreateRequirementDto = z.infer<typeof createRequirementDtoSchema>;

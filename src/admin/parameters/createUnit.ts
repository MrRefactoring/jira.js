import { z } from 'zod';
import { CreateUnitRequestSchema } from '../models';

export const CreateUnitSchema = z.object({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  body: z.array(CreateUnitRequestSchema),
});

export type CreateUnit = z.input<typeof CreateUnitSchema>;

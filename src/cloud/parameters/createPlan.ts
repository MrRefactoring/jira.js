import { z } from 'zod';
import { CreatePlanRequestSchema } from '../models';

/** @experimental */
export const CreatePlanSchema = z.object(CreatePlanRequestSchema.shape).extend({
  /** Whether to accept group IDs instead of group names. Group names are deprecated. */
  useGroupId: z.boolean().optional(),
});

/** @experimental */
export type CreatePlan = z.input<typeof CreatePlanSchema>;

import { z } from 'zod';

/** @experimental */
export const UpdatePlanSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** Whether to accept group IDs instead of group names. Group names are deprecated. */
  useGroupId: z.boolean().optional(),
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type UpdatePlan = z.input<typeof UpdatePlanSchema>;

import { z } from 'zod';

/** @experimental */
export const GetPlanSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** Whether to return group IDs instead of group names. Group names are deprecated. */
  useGroupId: z.boolean().optional(),
});

/** @experimental */
export type GetPlan = z.input<typeof GetPlanSchema>;

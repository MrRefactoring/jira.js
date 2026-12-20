import { z } from 'zod';

/** @experimental */
export const TrashPlanSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
});

/** @experimental */
export type TrashPlan = z.input<typeof TrashPlanSchema>;

import { z } from 'zod';

/** @experimental */
export const UpdatePlanOnlyTeamSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** The ID of the plan-only team. */
  planOnlyTeamId: z.number(),
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type UpdatePlanOnlyTeam = z.input<typeof UpdatePlanOnlyTeamSchema>;

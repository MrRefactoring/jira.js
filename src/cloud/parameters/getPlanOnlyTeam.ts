import { z } from 'zod';

/** @experimental */
export const GetPlanOnlyTeamSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** The ID of the plan-only team. */
  planOnlyTeamId: z.number(),
});

/** @experimental */
export type GetPlanOnlyTeam = z.input<typeof GetPlanOnlyTeamSchema>;

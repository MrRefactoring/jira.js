import { z } from 'zod';

/** @experimental */
export const DeletePlanOnlyTeamSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** The ID of the plan-only team. */
  planOnlyTeamId: z.number(),
});

/** @experimental */
export type DeletePlanOnlyTeam = z.input<typeof DeletePlanOnlyTeamSchema>;

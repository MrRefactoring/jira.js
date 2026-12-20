import { z } from 'zod';

/** @experimental */
export const UpdateAtlassianTeamSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** The ID of the Atlassian team. */
  atlassianTeamId: z.string(),
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type UpdateAtlassianTeam = z.input<typeof UpdateAtlassianTeamSchema>;

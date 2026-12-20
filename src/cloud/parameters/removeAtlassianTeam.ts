import { z } from 'zod';

/** @experimental */
export const RemoveAtlassianTeamSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** The ID of the Atlassian team. */
  atlassianTeamId: z.string(),
});

/** @experimental */
export type RemoveAtlassianTeam = z.input<typeof RemoveAtlassianTeamSchema>;

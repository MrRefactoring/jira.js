import { z } from 'zod';

/** @experimental */
export const GetTeamsSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
  /** The cursor to start from. If not provided, the first page will be returned. */
  cursor: z.string().optional(),
  /** The maximum number of plan teams to return per page. The maximum value is 50. The default value is 50. */
  maxResults: z.number().optional(),
});

/** @experimental */
export type GetTeams = z.input<typeof GetTeamsSchema>;

import { z } from 'zod';

export const GetAvailablePrioritiesByPrioritySchemeSchema = z.object({
  /** The index of the first item to return in a page of results (page offset). */
  startAt: z.string().optional(),
  /** The maximum number of items to return per page. */
  maxResults: z.string().optional(),
  /** The string to query priorities on by name. */
  query: z.string().optional(),
  /** The priority scheme ID. */
  schemeId: z.string(),
  /** A list of priority IDs to exclude from the results. */
  exclude: z.array(z.string()).optional(),
});

export type GetAvailablePrioritiesByPriorityScheme = z.input<typeof GetAvailablePrioritiesByPrioritySchemeSchema>;

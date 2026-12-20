import { z } from 'zod';

/** @experimental */
export const GetPrioritySchemeSchema = z.object({
  /** Id of priority scheme to get */
  schemeId: z.number(),
});

/** @experimental */
export type GetPriorityScheme = z.input<typeof GetPrioritySchemeSchema>;

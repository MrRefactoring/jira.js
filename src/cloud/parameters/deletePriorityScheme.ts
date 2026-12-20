import { z } from 'zod';

export const DeletePrioritySchemeSchema = z.object({
  /** The priority scheme ID. */
  schemeId: z.number(),
});

export type DeletePriorityScheme = z.input<typeof DeletePrioritySchemeSchema>;

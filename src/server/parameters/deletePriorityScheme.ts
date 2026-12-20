import { z } from 'zod';

/** @experimental */
export const DeletePrioritySchemeSchema = z.object({
  /** Id of priority scheme to delete */
  schemeId: z.number(),
});

/** @experimental */
export type DeletePriorityScheme = z.input<typeof DeletePrioritySchemeSchema>;

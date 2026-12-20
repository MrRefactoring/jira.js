import { z } from 'zod';

/** @experimental */
export const DeleteResolutionSchema = z.object({
  /** The ID of the issue resolution. */
  id: z.string(),
  /** The ID of the issue resolution that will replace the currently selected resolution. */
  replaceWith: z.string(),
});

/** @experimental */
export type DeleteResolution = z.input<typeof DeleteResolutionSchema>;

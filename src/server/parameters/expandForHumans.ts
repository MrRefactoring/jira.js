import { z } from 'zod';

/** @experimental */
export const ExpandForHumansSchema = z.object({
  /** The id of the attachment to expand. */
  id: z.string(),
});

/** @experimental */
export type ExpandForHumans = z.input<typeof ExpandForHumansSchema>;

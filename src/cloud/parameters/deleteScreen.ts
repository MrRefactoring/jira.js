import { z } from 'zod';

/** @experimental */
export const DeleteScreenSchema = z.object({
  /** The ID of the screen. */
  screenId: z.number(),
});

/** @experimental */
export type DeleteScreen = z.input<typeof DeleteScreenSchema>;

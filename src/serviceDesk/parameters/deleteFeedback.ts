import { z } from 'zod';

/** @experimental */
export const DeleteFeedbackSchema = z.object({
  /** The id or the key of the request to post the feedback on */
  requestIdOrKey: z.string(),
});

/** @experimental */
export type DeleteFeedback = z.input<typeof DeleteFeedbackSchema>;

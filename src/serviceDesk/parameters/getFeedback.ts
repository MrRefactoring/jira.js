import { z } from 'zod';

/** @experimental */
export const GetFeedbackSchema = z.object({
  /** The id or the key of the request to post the feedback on */
  requestIdOrKey: z.string(),
});

/** @experimental */
export type GetFeedback = z.input<typeof GetFeedbackSchema>;

import { z } from 'zod';
import { CSATFeedbackFullSchema } from '../models';

/** @experimental */
export const SubmitFeedbackSchema = z.object(CSATFeedbackFullSchema.shape).extend({
  /** The id or the key of the request to post the feedback on */
  requestIdOrKey: z.string(),
});

/** @experimental */
export type SubmitFeedback = z.input<typeof SubmitFeedbackSchema>;

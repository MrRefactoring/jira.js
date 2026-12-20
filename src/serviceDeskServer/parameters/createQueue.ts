import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { QueueCreateSchema } from '../models';

export const CreateQueueSchema = z.object({ ...QueueCreateSchema.shape, jql: JqlInputSchema.optional() }).extend({
  /** The ID of the service project. */
  serviceDeskId: z.string(),
});

export type CreateQueue = z.input<typeof CreateQueueSchema>;

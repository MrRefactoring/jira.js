import { z } from 'zod';
import { UpdatePrioritySchemeRequestSchema } from '../models';

export const UpdatePrioritySchemeSchema = z.object(UpdatePrioritySchemeRequestSchema.shape).extend({
  /** The ID of the priority scheme. */
  schemeId: z.number(),
});

export type UpdatePriorityScheme = z.input<typeof UpdatePrioritySchemeSchema>;

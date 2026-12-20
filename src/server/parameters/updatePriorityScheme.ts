import { z } from 'zod';
import { PrioritySchemeUpdateSchema } from '../models';

/** @experimental */
export const UpdatePrioritySchemeSchema = z.object(PrioritySchemeUpdateSchema.shape).extend({
  /** Id of the priority scheme to update */
  schemeId: z.number(),
});

/** @experimental */
export type UpdatePriorityScheme = z.input<typeof UpdatePrioritySchemeSchema>;

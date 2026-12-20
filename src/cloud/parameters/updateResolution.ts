import { z } from 'zod';
import { UpdateResolutionDetailsSchema } from '../models';

/** @experimental */
export const UpdateResolutionSchema = z.object(UpdateResolutionDetailsSchema.shape).extend({
  /** The ID of the issue resolution. */
  id: z.string(),
});

/** @experimental */
export type UpdateResolution = z.input<typeof UpdateResolutionSchema>;

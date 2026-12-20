import { z } from 'zod';
import { UpdateScreenDetailsSchema } from '../models';

/** @experimental */
export const UpdateScreenSchema = z.object(UpdateScreenDetailsSchema.shape).extend({
  /** The ID of the screen. */
  screenId: z.number(),
});

/** @experimental */
export type UpdateScreen = z.input<typeof UpdateScreenSchema>;

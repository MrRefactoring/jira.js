import { z } from 'zod';
import { UpdateNotificationSchemeDetailsSchema } from '../models';

export const UpdateNotificationSchemeSchema = z.object(UpdateNotificationSchemeDetailsSchema.shape).extend({
  /** The ID of the notification scheme. */
  id: z.string(),
});

export type UpdateNotificationScheme = z.input<typeof UpdateNotificationSchemeSchema>;

import { z } from 'zod';
import { UpdateNotificationSchemeDetailsSchema } from '../models';

/** @experimental */
export const UpdateNotificationSchemeSchema = z.object(UpdateNotificationSchemeDetailsSchema.shape).extend({
  /** The ID of the notification scheme. */
  id: z.string(),
});

/** @experimental */
export type UpdateNotificationScheme = z.input<typeof UpdateNotificationSchemeSchema>;

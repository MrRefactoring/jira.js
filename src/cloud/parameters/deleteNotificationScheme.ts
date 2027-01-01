import { z } from 'zod';

export const DeleteNotificationSchemeSchema = z.object({
  /** The ID of the notification scheme. */
  notificationSchemeId: z.string(),
});

export type DeleteNotificationScheme = z.input<typeof DeleteNotificationSchemeSchema>;

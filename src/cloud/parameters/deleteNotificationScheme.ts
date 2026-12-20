import { z } from 'zod';

/** @experimental */
export const DeleteNotificationSchemeSchema = z.object({
  /** The ID of the notification scheme. */
  notificationSchemeId: z.string(),
});

/** @experimental */
export type DeleteNotificationScheme = z.input<typeof DeleteNotificationSchemeSchema>;

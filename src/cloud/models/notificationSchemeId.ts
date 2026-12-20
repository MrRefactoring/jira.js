import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The ID of a notification scheme.
 *
 * @experimental
 */
export const NotificationSchemeIdSchema = apiObject({
  /** The ID of a notification scheme. */
  id: z.string(),
});

/** @experimental */
export type NotificationSchemeId = z.infer<typeof NotificationSchemeIdSchema>;

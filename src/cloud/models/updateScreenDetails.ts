import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Details of a screen.
 *
 * @experimental
 */
export const UpdateScreenDetailsSchema = apiObject({
  /** The description of the screen. The maximum length is 255 characters. */
  description: z.string().optional(),
  /** The name of the screen. The name must be unique. The maximum length is 255 characters. */
  name: z.string().optional(),
});

/** @experimental */
export type UpdateScreenDetails = z.infer<typeof UpdateScreenDetailsSchema>;

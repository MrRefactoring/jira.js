import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The ID of an issue resolution.
 *
 * @experimental
 */
export const ResolutionIdSchema = apiObject({
  /** The ID of the issue resolution. */
  id: z.string(),
});

/** @experimental */
export type ResolutionId = z.infer<typeof ResolutionIdSchema>;

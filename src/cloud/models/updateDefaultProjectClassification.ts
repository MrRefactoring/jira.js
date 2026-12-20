import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The request for updating the default project classification level.
 *
 * @experimental
 */
export const UpdateDefaultProjectClassificationSchema = apiObject({
  /** The ID of the project classification. */
  id: z.string(),
});

/** @experimental */
export type UpdateDefaultProjectClassification = z.infer<typeof UpdateDefaultProjectClassificationSchema>;

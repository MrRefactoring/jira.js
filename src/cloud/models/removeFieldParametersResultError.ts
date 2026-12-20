import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Error during remove field parameters operation.
 *
 * @experimental
 */
export const RemoveFieldParametersResultErrorSchema = apiObject({
  code: z.string().optional(),
  message: z.string().optional(),
});

/** @experimental */
export type RemoveFieldParametersResultError = z.infer<typeof RemoveFieldParametersResultErrorSchema>;

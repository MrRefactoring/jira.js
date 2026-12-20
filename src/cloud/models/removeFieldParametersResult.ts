import { z } from 'zod';
import { apiObject } from '#/core';
import { SuccessOrErrorResultsSchema } from './successOrErrorResults';

/**
 * Result of remove field parameters operation.
 *
 * @experimental
 */
export const RemoveFieldParametersResultSchema = apiObject({
  results: z.array(SuccessOrErrorResultsSchema).optional(),
});

/** @experimental */
export type RemoveFieldParametersResult = z.infer<typeof RemoveFieldParametersResultSchema>;

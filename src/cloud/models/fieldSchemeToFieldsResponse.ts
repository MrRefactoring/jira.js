import { z } from 'zod';
import { apiObject } from '#/core';
import { FieldSchemeToFieldsPartialFailureSchema } from './fieldSchemeToFieldsPartialFailure';

/**
 * Response for updating field associations.
 *
 * @experimental
 */
export const FieldSchemeToFieldsResponseSchema = apiObject({
  results: z.array(FieldSchemeToFieldsPartialFailureSchema),
});

/** @experimental */
export type FieldSchemeToFieldsResponse = z.infer<typeof FieldSchemeToFieldsResponseSchema>;

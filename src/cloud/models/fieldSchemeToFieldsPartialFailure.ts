import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Partial failure result when updating field scheme to fields associations.
 *
 * @experimental
 */
export const FieldSchemeToFieldsPartialFailureSchema = apiObject({
  error: z.string().optional(),
  fieldId: z.string(),
  schemeId: z.number(),
  success: z.boolean(),
  workTypeIds: z.array(z.number()),
});

/** @experimental */
export type FieldSchemeToFieldsPartialFailure = z.infer<typeof FieldSchemeToFieldsPartialFailureSchema>;

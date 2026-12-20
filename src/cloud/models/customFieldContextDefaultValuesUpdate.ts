import { z } from 'zod';
import { apiObject } from '#/core';
import { ContextDefaultValueUpdateSchema } from './contextDefaultValueUpdate';

/**
 * Default value updates grouped by context and issue type.
 *
 * @experimental
 */
export const CustomFieldContextDefaultValuesUpdateSchema = apiObject({
  /** The contexts to update. */
  contexts: z.array(ContextDefaultValueUpdateSchema),
});

/** @experimental */
export type CustomFieldContextDefaultValuesUpdate = z.infer<typeof CustomFieldContextDefaultValuesUpdateSchema>;

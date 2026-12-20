import { z } from 'zod';
import { apiObject } from '#/core';

/** The default value for a version picker custom field. */
export const CustomFieldContextDefaultValueSingleVersionPickerSchema = apiObject({
  /** The ID of the context. */
  contextId: z.string(),
  type: z.enum(['version.single']),
  /** The ID of the default version. */
  versionId: z.string(),
});

export type CustomFieldContextDefaultValueSingleVersionPicker = z.infer<
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema
>;

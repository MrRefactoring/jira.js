import { z } from 'zod';
import { apiObject } from '#/core';

/** The default value for a multiple version picker custom field. */
export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = apiObject({
  /** The ID of the context. */
  contextId: z.string(),
  type: z.enum(['version.multiple']),
  /** The IDs of the default versions. */
  versionIds: z.array(z.string()),
});

export type CustomFieldContextDefaultValueMultipleVersionPicker = z.infer<
  typeof CustomFieldContextDefaultValueMultipleVersionPickerSchema
>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** The default text for a text area custom field. */
export const CustomFieldContextDefaultValueTextAreaSchema = apiObject({
  /** The ID of the context. */
  contextId: z.string(),
  /** The default text. The maximum length is the instance's text field character limit. */
  text: z.string().optional(),
  type: z.enum(['textarea']),
});

export type CustomFieldContextDefaultValueTextArea = z.infer<typeof CustomFieldContextDefaultValueTextAreaSchema>;

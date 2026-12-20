import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default text for a text area custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueTextAreaPayloadSchema = apiObject({
  /** The default text. The maximum length is the instance's text field character limit. */
  text: z.string().optional(),
  type: z.enum(['textarea']),
});

/** @experimental */
export type IssueTypeDefaultValueTextAreaPayload = z.infer<typeof IssueTypeDefaultValueTextAreaPayloadSchema>;

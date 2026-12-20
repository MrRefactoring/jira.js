import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default text for a plain text paragraph custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueLongTextPayloadSchema = apiObject({
  /** The default text. Line breaks are preserved. The maximum length is the instance's text field character limit. */
  text: z.string().optional(),
  type: z.enum(['longtext']),
});

/** @experimental */
export type IssueTypeDefaultValueLongTextPayload = z.infer<typeof IssueTypeDefaultValueLongTextPayloadSchema>;

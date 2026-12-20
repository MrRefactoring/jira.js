import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default text for a text custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueTextFieldPayloadSchema = apiObject({
  /** The default text. The maximum length is 254 characters. */
  text: z.string().optional(),
  type: z.enum(['textfield']),
});

/** @experimental */
export type IssueTypeDefaultValueTextFieldPayload = z.infer<typeof IssueTypeDefaultValueTextFieldPayloadSchema>;

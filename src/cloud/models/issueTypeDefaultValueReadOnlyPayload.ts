import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default text for a read only custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueReadOnlyPayloadSchema = apiObject({
  /** The default text. The maximum length is 255 characters. */
  text: z.string().optional(),
  type: z.enum(['readonly']),
});

/** @experimental */
export type IssueTypeDefaultValueReadOnlyPayload = z.infer<typeof IssueTypeDefaultValueReadOnlyPayloadSchema>;

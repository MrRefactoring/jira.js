import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Defaults for a User Picker (single) custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueSingleUserPickerPayloadSchema = apiObject({
  /** The ID of the default user. */
  accountId: z.string(),
  type: z.enum(['single.user.select']),
});

/** @experimental */
export type IssueTypeDefaultValueSingleUserPickerPayload = z.infer<
  typeof IssueTypeDefaultValueSingleUserPickerPayloadSchema
>;

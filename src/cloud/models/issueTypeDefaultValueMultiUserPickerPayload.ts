import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a User Picker (multiple) custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueMultiUserPickerPayloadSchema = apiObject({
  /** The IDs of the default users. */
  accountIds: z.array(z.string()),
  type: z.enum(['multi.user.select']),
});

/** @experimental */
export type IssueTypeDefaultValueMultiUserPickerPayload = z.infer<
  typeof IssueTypeDefaultValueMultiUserPickerPayloadSchema
>;

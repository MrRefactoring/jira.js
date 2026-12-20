import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a group picker custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueSingleGroupPickerPayloadSchema = apiObject({
  /** The ID of the the default group. */
  groupId: z.string(),
  type: z.enum(['grouppicker.single']),
});

/** @experimental */
export type IssueTypeDefaultValueSingleGroupPickerPayload = z.infer<
  typeof IssueTypeDefaultValueSingleGroupPickerPayloadSchema
>;

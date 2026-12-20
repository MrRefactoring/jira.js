import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a multiple group picker custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueMultipleGroupPickerPayloadSchema = apiObject({
  /** The IDs of the default groups. */
  groupIds: z.array(z.string()),
  type: z.enum(['grouppicker.multiple']),
});

/** @experimental */
export type IssueTypeDefaultValueMultipleGroupPickerPayload = z.infer<
  typeof IssueTypeDefaultValueMultipleGroupPickerPayloadSchema
>;

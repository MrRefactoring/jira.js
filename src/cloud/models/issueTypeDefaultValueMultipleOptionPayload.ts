import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a multi-select custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueMultipleOptionPayloadSchema = apiObject({
  /** The list of IDs of the default options. */
  optionIds: z.array(z.string()),
  type: z.enum(['option.multiple']),
});

/** @experimental */
export type IssueTypeDefaultValueMultipleOptionPayload = z.infer<
  typeof IssueTypeDefaultValueMultipleOptionPayloadSchema
>;

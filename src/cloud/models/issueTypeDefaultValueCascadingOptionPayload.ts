import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a cascading select custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueCascadingOptionPayloadSchema = apiObject({
  /** The ID of the default cascading option. */
  cascadingOptionId: z.string().optional(),
  /** The ID of the default option. */
  optionId: z.string(),
  type: z.enum(['option.cascading']),
});

/** @experimental */
export type IssueTypeDefaultValueCascadingOptionPayload = z.infer<
  typeof IssueTypeDefaultValueCascadingOptionPayloadSchema
>;

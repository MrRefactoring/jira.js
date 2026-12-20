import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a single select custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueSingleOptionPayloadSchema = apiObject({
  /** The ID of the default option. */
  optionId: z.string(),
  type: z.enum(['option.single']),
});

/** @experimental */
export type IssueTypeDefaultValueSingleOptionPayload = z.infer<typeof IssueTypeDefaultValueSingleOptionPayloadSchema>;

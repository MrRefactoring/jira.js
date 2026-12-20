import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a Forge collection of groups custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeMultiGroupFieldPayloadSchema = apiObject({
  /** The IDs of the default groups. */
  groupIds: z.array(z.string()),
  type: z.enum(['forge.group.list']),
});

/** @experimental */
export type IssueTypeDefaultValueForgeMultiGroupFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeMultiGroupFieldPayloadSchema
>;

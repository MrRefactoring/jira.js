import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Defaults for a Forge collection of users custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeMultiUserFieldPayloadSchema = apiObject({
  /** The IDs of the default users. */
  accountIds: z.array(z.string()),
  type: z.enum(['forge.user.list']),
});

/** @experimental */
export type IssueTypeDefaultValueForgeMultiUserFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeMultiUserFieldPayloadSchema
>;

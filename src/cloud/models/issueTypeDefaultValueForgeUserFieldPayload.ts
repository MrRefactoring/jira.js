import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Defaults for a Forge user custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeUserFieldPayloadSchema = apiObject({
  /** The ID of the default user. */
  accountId: z.string(),
  type: z.enum(['forge.user']),
});

/** @experimental */
export type IssueTypeDefaultValueForgeUserFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeUserFieldPayloadSchema
>;

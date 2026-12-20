import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a Forge group custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeGroupFieldPayloadSchema = apiObject({
  /** The ID of the the default group. */
  groupId: z.string(),
  type: z.enum(['forge.group']),
});

/** @experimental */
export type IssueTypeDefaultValueForgeGroupFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeGroupFieldPayloadSchema
>;

import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a multiple version picker custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueMultipleVersionPayloadSchema = apiObject({
  type: z.enum(['version.multiple']),
  /** The IDs of the default versions. */
  versionIds: z.array(z.string()),
});

/** @experimental */
export type IssueTypeDefaultValueMultipleVersionPayload = z.infer<
  typeof IssueTypeDefaultValueMultipleVersionPayloadSchema
>;

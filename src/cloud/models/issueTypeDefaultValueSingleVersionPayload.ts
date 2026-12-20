import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a version picker custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueSingleVersionPayloadSchema = apiObject({
  type: z.enum(['version.single']),
  /** The ID of the default version. */
  versionId: z.string(),
});

/** @experimental */
export type IssueTypeDefaultValueSingleVersionPayload = z.infer<typeof IssueTypeDefaultValueSingleVersionPayloadSchema>;

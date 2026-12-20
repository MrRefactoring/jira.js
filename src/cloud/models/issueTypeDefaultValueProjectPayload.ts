import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a project custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueProjectPayloadSchema = apiObject({
  /** The ID of the default project. */
  projectId: z.string(),
  type: z.enum(['project']),
});

/** @experimental */
export type IssueTypeDefaultValueProjectPayload = z.infer<typeof IssueTypeDefaultValueProjectPayloadSchema>;

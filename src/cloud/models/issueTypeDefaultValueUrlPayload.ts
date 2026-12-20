import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a URL custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueUrlPayloadSchema = apiObject({
  type: z.enum(['url']),
  /** The default URL. */
  url: z.string(),
});

/** @experimental */
export type IssueTypeDefaultValueUrlPayload = z.infer<typeof IssueTypeDefaultValueUrlPayloadSchema>;

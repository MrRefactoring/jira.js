import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * `invalid-request`: A body that isn't JSON or has the wrong shape, for fields without a type of their own. Nothing is
 * written.
 */
export const InvalidRequestProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/invalid-request']),
  title: openEnum(['Invalid request']),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /**
   * JSON Pointer (starting with `/`) to the body member with the wrong shape, such as `/rows` or `/rows/3`. An empty
   * string, which identifies the entire body, when the body isn't valid JSON.
   */
  field: z.string().optional(),
});

export type InvalidRequestProblem = z.infer<typeof InvalidRequestProblemSchema>;

import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * `invalid-parameter`: An unknown query parameter, or a value the endpoint doesn't support, such as a page limit
 * outside 1-100 or a cursor built for another path.
 */
export const InvalidParameterProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/invalid-parameter']),
  title: openEnum(['Invalid parameter']),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** Name of the unsupported or invalid query parameter, such as `limit`, `cursor` or `orderBy`. */
  parameter: z.string(),
});

export type InvalidParameterProblem = z.infer<typeof InvalidParameterProblemSchema>;

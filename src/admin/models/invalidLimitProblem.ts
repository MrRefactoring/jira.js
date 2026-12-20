import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `invalid-limit`: A missing or non-integer `limit`, or one below 25. */
export const InvalidLimitProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/invalid-limit']),
  title: openEnum(['Invalid limit']),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** JSON Pointer (starting with `/`) to the limit, such as `/limit`. */
  field: z.string(),
});

export type InvalidLimitProblem = z.infer<typeof InvalidLimitProblemSchema>;

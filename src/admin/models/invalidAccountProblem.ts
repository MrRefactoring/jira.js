import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `invalid-account`: A missing or malformed `accountId` in a body, a batch read or the `{accountId}` path segment. */
export const InvalidAccountProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/invalid-account']),
  title: openEnum(['Invalid account']),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** The malformed account ID. Omitted when the value isn't a string. */
  accountId: z.string().optional(),
  /**
   * JSON Pointer (starting with `/`) to the bad element of a body, such as `/filters/accountIds/1`. Absent for the
   * `{accountId}` path segment.
   */
  field: z.string().optional(),
});

export type InvalidAccountProblem = z.infer<typeof InvalidAccountProblemSchema>;

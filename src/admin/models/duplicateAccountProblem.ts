import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `duplicate-account`: The API rejects the entire request because it contains the same `accountId` more than once. */
export const DuplicateAccountProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/duplicate-account']),
  title: openEnum(['Duplicate account']),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** The repeated account. */
  accountId: z.string(),
  /** JSON Pointer (starting with `/`) to the repeated row, such as `/rows/1`. */
  field: z.string(),
});

export type DuplicateAccountProblem = z.infer<typeof DuplicateAccountProblemSchema>;

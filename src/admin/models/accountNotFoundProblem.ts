import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `account-not-found`: The account doesn't exist. */
export const AccountNotFoundProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/account-not-found']),
  title: openEnum(['Account not found']),
  status: z.literal(404),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** ID for the account that doesn't exist. */
  accountId: z.string(),
});

export type AccountNotFoundProblem = z.infer<typeof AccountNotFoundProblemSchema>;

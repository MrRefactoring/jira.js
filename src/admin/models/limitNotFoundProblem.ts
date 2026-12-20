import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `limit-not-found`: The account has no limit for the meter, a repeated DELETE included. */
export const LimitNotFoundProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/limit-not-found']),
  title: openEnum(['Limit not found']),
  status: z.literal(404),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** The account without a limit. */
  accountId: z.string(),
  /** The meter. */
  meterId: z.string(),
});

export type LimitNotFoundProblem = z.infer<typeof LimitNotFoundProblemSchema>;

import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * `limit-rejected`: The limit write couldn't be applied because the account's limit changed while the request was being
 * processed.
 */
export const LimitRejectedProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/limit-rejected']),
  title: openEnum(['Limit rejected']),
  status: z.literal(409),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** The account whose limit couldn't be set. */
  accountId: z.string(),
});

export type LimitRejectedProblem = z.infer<typeof LimitRejectedProblemSchema>;

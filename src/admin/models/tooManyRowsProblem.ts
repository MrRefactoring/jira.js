import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `too-many-rows`: More than 50 rows (batch PUT) or more than 100 account IDs (batch reads), or an empty batch. */
export const TooManyRowsProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/too-many-rows']),
  title: openEnum(['Too many rows']),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** Maximum accepted row count: 50 for batch PUT, 100 for batch search. */
  maxRows: z.number(),
});

export type TooManyRowsProblem = z.infer<typeof TooManyRowsProblemSchema>;

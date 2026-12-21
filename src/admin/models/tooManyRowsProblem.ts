import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `too-many-rows`: The batch is empty or contains more than `maxRows` items. */
export const TooManyRowsProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/too-many-rows']),
  title: openEnum(['Too many rows']),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** The maximum number of items the endpoint accepts in one request. */
  maxRows: z.number(),
});

export type TooManyRowsProblem = z.infer<typeof TooManyRowsProblemSchema>;

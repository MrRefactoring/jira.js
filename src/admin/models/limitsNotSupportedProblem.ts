import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `limits-not-supported`: The meter has `limits.supported` set to `false`. Returned on its `/limits` path. */
export const LimitsNotSupportedProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/limits-not-supported']),
  title: openEnum(["Meter doesn't support limits"]),
  status: z.literal(400),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** The meter that doesn't support limits. */
  meterId: z.string(),
});

export type LimitsNotSupportedProblem = z.infer<typeof LimitsNotSupportedProblemSchema>;

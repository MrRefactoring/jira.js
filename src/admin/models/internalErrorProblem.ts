import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `internal-error`: An unexpected error. Retry later, and contact support if it keeps happening. No extension fields. */
export const InternalErrorProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/internal-error']),
  title: openEnum(['Internal error']),
  status: z.literal(500),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
});

export type InternalErrorProblem = z.infer<typeof InternalErrorProblemSchema>;

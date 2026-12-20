import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** `service-unavailable`: The request couldn't be served right now. Retrying is safe. No extension fields. */
export const ServiceUnavailableProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/service-unavailable']),
  title: openEnum(['Service unavailable']),
  status: z.literal(503),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
});

export type ServiceUnavailableProblem = z.infer<typeof ServiceUnavailableProblemSchema>;

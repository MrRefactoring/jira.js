import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * `meter-not-found`: The `meterId` in the path isn't a meter provisioned for the organization, or the meter is
 * deactivated for the organization.
 */
export const MeterNotFoundProblemSchema = apiObject({
  type: openEnum(['https://developer.atlassian.com/cloud/admin/organization/meters/problems/meter-not-found']),
  title: openEnum(['Meter not found']),
  status: z.literal(404),
  /** Explanation of this error. */
  detail: z.string(),
  /** Request path without the internal `/api` prefix. */
  instance: z.string(),
  /** The requested meter. */
  meterId: z.string(),
});

export type MeterNotFoundProblem = z.infer<typeof MeterNotFoundProblemSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';
import { UbpDeleteLimitsRowProblemSchema } from './ubpDeleteLimitsRowProblem';

/**
 * One item per input row, in request order. `FAILURE` includes `error`; `SUCCESS` carries nothing else, because a
 * removed limit has no value left to report.
 */
export const UbpDeleteLimitResultSchema = apiObject({
  accountId: z.string().nullable(),
  /**
   * Outcome of this row, not an HTTP status. Known values are `SUCCESS` and `FAILURE`. Clients must tolerate unknown
   * values.
   */
  status: z.string(),
  error: UbpDeleteLimitsRowProblemSchema.optional(),
});

export type UbpDeleteLimitResult = z.infer<typeof UbpDeleteLimitResultSchema>;

import { z } from 'zod';

/** @experimental */
export const GetIssueLimitReportSchema = z.object({
  /**
   * Return issue keys instead of issue ids in the response.
   *
   * Usage: Add `?isReturningKeys=true` to the end of the path to request issue keys.
   */
  isReturningKeys: z.boolean().optional(),
});

/** @experimental */
export type GetIssueLimitReport = z.input<typeof GetIssueLimitReportSchema>;

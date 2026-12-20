import { z } from 'zod';
import { apiObject } from '#/core';

export const MeterSummaryUsageSchema = apiObject({
  /** Total usage in the current billing period. */
  total: z.number(),
});

export type MeterSummaryUsage = z.infer<typeof MeterSummaryUsageSchema>;

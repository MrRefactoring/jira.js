import { z } from 'zod';
import { apiObject } from '#/core';
import { MeterSummaryAllowanceSchema } from './meterSummaryAllowance';
import { MeterSummaryUsageSchema } from './meterSummaryUsage';

export const MeterSummarySchema = apiObject({
  allowance: MeterSummaryAllowanceSchema,
  usage: MeterSummaryUsageSchema,
  /**
   * Start of the UTC day on which the next reset happens, as an ISO 8601 timestamp (always `T00:00:00Z`). The reset can
   * happen at any time during that UTC day. Null when unavailable.
   */
  resetDate: z.coerce.date().nullable(),
});

export type MeterSummary = z.infer<typeof MeterSummarySchema>;

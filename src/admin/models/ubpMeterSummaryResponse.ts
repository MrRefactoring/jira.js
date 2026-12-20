import type { z } from 'zod';
import { apiObject } from '#/core';
import { MeterSummarySchema } from './meterSummary';

export const UbpMeterSummaryResponseSchema = apiObject({
  data: MeterSummarySchema,
});

export type UbpMeterSummaryResponse = z.infer<typeof UbpMeterSummaryResponseSchema>;

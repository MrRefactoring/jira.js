import type { z } from 'zod';
import { apiObject } from '#/core';
import { MeterResourceSchema } from './meterResource';

export const UbpMeterResponseSchema = apiObject({
  data: MeterResourceSchema,
});

export type UbpMeterResponse = z.infer<typeof UbpMeterResponseSchema>;

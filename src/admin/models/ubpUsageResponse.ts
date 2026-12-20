import type { z } from 'zod';
import { apiObject } from '#/core';
import { AccountMeterUsageSchema } from './accountMeterUsage';

export const UbpUsageResponseSchema = apiObject({
  data: AccountMeterUsageSchema,
});

export type UbpUsageResponse = z.infer<typeof UbpUsageResponseSchema>;

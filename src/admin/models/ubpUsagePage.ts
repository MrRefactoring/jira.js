import { z } from 'zod';
import { apiObject } from '#/core';
import { AccountMeterUsageSchema } from './accountMeterUsage';
import { MeterListLinksSchema } from './meterListLinks';

export const UbpUsagePageSchema = apiObject({
  data: z.array(AccountMeterUsageSchema),
  links: MeterListLinksSchema,
});

export type UbpUsagePage = z.infer<typeof UbpUsagePageSchema>;

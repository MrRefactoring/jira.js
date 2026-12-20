import { z } from 'zod';
import { apiObject } from '#/core';
import { AccountMeterLimitSchema } from './accountMeterLimit';
import { MeterListLinksSchema } from './meterListLinks';

export const UbpLimitPageSchema = apiObject({
  data: z.array(AccountMeterLimitSchema),
  links: MeterListLinksSchema,
});

export type UbpLimitPage = z.infer<typeof UbpLimitPageSchema>;

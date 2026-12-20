import type { z } from 'zod';
import { apiObject } from '#/core';
import { AccountMeterLimitSchema } from './accountMeterLimit';

export const UbpLimitResponseSchema = apiObject({
  data: AccountMeterLimitSchema,
});

export type UbpLimitResponse = z.infer<typeof UbpLimitResponseSchema>;

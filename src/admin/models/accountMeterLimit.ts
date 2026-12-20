import { z } from 'zod';
import { apiObject } from '#/core';

export const AccountMeterLimitSchema = apiObject({
  accountId: z.string(),
  limit: z.number(),
});

export type AccountMeterLimit = z.infer<typeof AccountMeterLimitSchema>;

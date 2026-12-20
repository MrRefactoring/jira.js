import { z } from 'zod';
import { apiObject } from '#/core';
import { AccountMeterLimitSchema } from './accountMeterLimit';

export const AccountMeterLimitSearchResultsSchema = apiObject({
  data: z.array(AccountMeterLimitSchema),
});

export type AccountMeterLimitSearchResults = z.infer<typeof AccountMeterLimitSearchResultsSchema>;

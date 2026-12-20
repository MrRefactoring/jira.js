import { z } from 'zod';
import { apiObject } from '#/core';
import { AccountMeterUsageSchema } from './accountMeterUsage';

export const AccountMeterUsageSearchResultsSchema = apiObject({
  data: z.array(AccountMeterUsageSchema),
});

export type AccountMeterUsageSearchResults = z.infer<typeof AccountMeterUsageSearchResultsSchema>;

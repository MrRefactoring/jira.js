import { z } from 'zod';
import { apiObject } from '#/core';

export const AccountMeterUsageSchema = apiObject({
  accountId: z.string(),
  limit: z.number().nullable(),
  usage: z.number(),
  /** Max(0, limit - usage), or null when no limit exists. */
  balance: z.number().nullable(),
  /**
   * Describes usage relative to the account's configured limit only. Known values are `WITHIN_LIMIT` and
   * `LIMIT_REACHED`. `LIMIT_REACHED` applies when a limit exists and usage is greater than or equal to it; otherwise,
   * `WITHIN_LIMIT` applies. `WITHIN_LIMIT` does not guarantee that usage is permitted; organization-level and system
   * limits can still block the account. Clients must tolerate unknown values as new states are added.
   */
  usageState: z.string(),
});

export type AccountMeterUsage = z.infer<typeof AccountMeterUsageSchema>;

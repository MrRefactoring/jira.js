import { z } from 'zod';
import { AccountMeterUsageSearchRequestSchema } from '../models';

export const SearchAccountMeterLimitsSchema = z.object(AccountMeterUsageSearchRequestSchema.shape).extend({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  /**
   * Unique ID of the meter. Use the [List meters
   * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-meters/#api-v1-orgs-orgid-meters-get)
   * and take the `id` from the matching item in the response's `data` array. To find the Rovo credits meter, set the
   * `key` query parameter to `rovo-credits`.
   */
  meterId: z.string(),
});

export type SearchAccountMeterLimits = z.input<typeof SearchAccountMeterLimitsSchema>;

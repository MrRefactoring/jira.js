import { z } from 'zod';
import { UbpSetLimitRequestSchema } from '../models';

export const SetAccountMeterLimitSchema = z.object(UbpSetLimitRequestSchema.shape).extend({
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
  /**
   * Every user has a unique ID. Find a user’s account ID by using the [Get users
   * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-users/#api-v2-orgs-orgid-directories-directoryid-users-get).
   *
   * Use the account ID, not an actor ARI. Both supported unprefixed and prefixed account IDs are accepted.
   */
  accountId: z.string(),
});

export type SetAccountMeterLimit = z.input<typeof SetAccountMeterLimitSchema>;

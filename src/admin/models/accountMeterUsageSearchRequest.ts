import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Read up to 100 accounts. IDs are kept in request order; duplicates count toward the maximum and produce one item per
 * occurrence.
 */
export const AccountMeterUsageSearchRequestSchema = apiObject({
  filters: apiObject({
    /**
     * Account IDs in request order; duplicates are allowed and count toward the limit.
     *
     * Every user has a unique ID. Find a user’s account ID by using the [Get users
     * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-users/#api-v2-orgs-orgid-directories-directoryid-users-get).
     */
    accountIds: z.array(z.string()),
  }),
});

export type AccountMeterUsageSearchRequest = z.infer<typeof AccountMeterUsageSearchRequestSchema>;

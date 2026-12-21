import { z } from 'zod';
import { apiObject } from '#/core';

export const UbpDeleteLimitsRowSchema = apiObject({
  /**
   * Every user has a unique ID. Find a user’s account ID by using the [Get users
   * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-users/#api-v2-orgs-orgid-directories-directoryid-users-get).
   */
  accountId: z.string(),
});

export type UbpDeleteLimitsRow = z.infer<typeof UbpDeleteLimitsRowSchema>;

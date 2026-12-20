import { z } from 'zod';
import { openEnum } from '#/core';

/** @experimental */
export const GetApproximateApplicationLicenseCountSchema = z.object({
  /** The ID of the application, represents a specific version of Jira. */
  applicationKey: openEnum(['jira-core', 'jira-product-discovery', 'jira-software', 'jira-servicedesk']),
});

/** @experimental */
export type GetApproximateApplicationLicenseCount = z.input<typeof GetApproximateApplicationLicenseCountSchema>;

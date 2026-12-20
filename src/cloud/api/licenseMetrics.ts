import { LicenseSchema, type License } from '../models/license';
import { LicenseMetricSchema, type LicenseMetric } from '../models/licenseMetric';
import type { GetApproximateApplicationLicenseCount } from '../parameters/getApproximateApplicationLicenseCount';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns licensing information about the Jira instance.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export async function getLicense(client: Client, options?: RequestOptions): Promise<License> {
  const config: SendRequestOptions<License> = {
    url: '/rest/api/3/instance/license',
    method: 'GET',
    schema: LicenseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the approximate number of user accounts across all Jira licenses. Note that this information is cached with a
 * 7-day lifecycle and could be stale at the time of call.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getApproximateLicenseCount(client: Client, options?: RequestOptions): Promise<LicenseMetric> {
  const config: SendRequestOptions<LicenseMetric> = {
    url: '/rest/api/3/license/approximateLicenseCount',
    method: 'GET',
    schema: LicenseMetricSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the total approximate number of user accounts for a single Jira license. Note that this information is cached
 * with a 7-day lifecycle and could be stale at the time of call.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getApproximateApplicationLicenseCount(
  client: Client,
  parameters: GetApproximateApplicationLicenseCount,
  options?: RequestOptions,
): Promise<LicenseMetric> {
  const config: SendRequestOptions<LicenseMetric> = {
    url: `/rest/api/3/license/approximateLicenseCount/product/${parameters.applicationKey}`,
    method: 'GET',
    schema: LicenseMetricSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

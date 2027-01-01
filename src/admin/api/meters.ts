import { type PageRequest, requestPages } from '#/core/pageRequest';
import { MeterListResponseSchema, type MeterListResponse } from '../models/meterListResponse';
import { UbpMeterResponseSchema, type UbpMeterResponse } from '../models/ubpMeterResponse';
import { UbpMeterSummaryResponseSchema, type UbpMeterSummaryResponse } from '../models/ubpMeterSummaryResponse';
import {
  AccountMeterUsageSearchResultsSchema,
  type AccountMeterUsageSearchResults,
} from '../models/accountMeterUsageSearchResults';
import {
  AccountMeterLimitSearchResultsSchema,
  type AccountMeterLimitSearchResults,
} from '../models/accountMeterLimitSearchResults';
import { UbpLimitPageSchema, type UbpLimitPage } from '../models/ubpLimitPage';
import { UbpSetLimitsResponseSchema, type UbpSetLimitsResponse } from '../models/ubpSetLimitsResponse';
import { UbpDeleteLimitsResponseSchema, type UbpDeleteLimitsResponse } from '../models/ubpDeleteLimitsResponse';
import { UbpLimitResponseSchema, type UbpLimitResponse } from '../models/ubpLimitResponse';
import { UbpUsagePageSchema, type UbpUsagePage } from '../models/ubpUsagePage';
import { UbpUsageResponseSchema, type UbpUsageResponse } from '../models/ubpUsageResponse';
import type { ListMeters } from '../parameters/listMeters';
import type { GetMeter } from '../parameters/getMeter';
import type { GetMeterSummary } from '../parameters/getMeterSummary';
import type { SearchAccountMeterUsage } from '../parameters/searchAccountMeterUsage';
import type { SearchAccountMeterLimits } from '../parameters/searchAccountMeterLimits';
import type { ListAccountMeterLimits } from '../parameters/listAccountMeterLimits';
import type { SetAccountMeterLimits } from '../parameters/setAccountMeterLimits';
import type { DeleteAccountMeterLimits } from '../parameters/deleteAccountMeterLimits';
import type { GetAccountMeterLimit } from '../parameters/getAccountMeterLimit';
import type { SetAccountMeterLimit } from '../parameters/setAccountMeterLimit';
import type { DeleteAccountMeterLimit } from '../parameters/deleteAccountMeterLimit';
import type { ListAccountMeterUsage } from '../parameters/listAccountMeterUsage';
import type { GetAccountMeterUsage } from '../parameters/getAccountMeterUsage';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Lists active meters provisioned for the organization.
 *
 * - The optional `key` filter selects a specific meter, such as `rovo-credits`.
 * - Results are not paginated; the `links` object contains only `self`.
 *
 * Learn how to find the Rovo credits meter with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/find-the-rovo-credits-meter/).
 *
 * **Note:** This API currently returns only the `rovo-credits` meter.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export function listMeters(
  client: Client,
  parameters: ListMeters,
  options?: RequestOptions,
): PageRequest<MeterListResponse, 'data'> {
  return requestPages({
    method: 'listMeters',
    initial: parameters,
    key: 'data',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<MeterListResponse> = {
        url: `/admin/v1/orgs/${parameters.orgId}/meters`,
        method: 'GET',
        searchParams: {
          key: parameters.key,
        },
        schema: MeterListResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the meter by ID.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export async function getMeter(
  client: Client,
  parameters: GetMeter,
  options?: RequestOptions,
): Promise<UbpMeterResponse> {
  const config: SendRequestOptions<UbpMeterResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}`,
    method: 'GET',
    schema: UbpMeterResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns allowance and usage for the current billing period.
 *
 * Learn how to check your organization's allowance and usage with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/check-organization-allowance-and-usage/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export async function getMeterSummary(
  client: Client,
  parameters: GetMeterSummary,
  options?: RequestOptions,
): Promise<UbpMeterSummaryResponse> {
  const config: SendRequestOptions<UbpMeterSummaryResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/summary`,
    method: 'GET',
    schema: UbpMeterSummaryResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns one usage record for every well-formed ID, in request order, preserving duplicates.
 *
 * - An account with no recorded usage returns `usage` as `0`. If it also has no configured limit, `limit` and `balance`
 *   are `null`, and `usageState` is `WITHIN_LIMIT`.
 * - The request doesn’t check that an account exists, or whether a meter supports limits.
 * - If any account ID is malformed, the entire request is rejected.
 * - If the results can’t be retrieved right now, the request returns `service-unavailable` and no results.
 *
 * Learn how to check usage and limits in batches with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/check-usage-and-limits-in-batches/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export function searchAccountMeterUsage(
  client: Client,
  parameters: SearchAccountMeterUsage,
  options?: RequestOptions,
): PageRequest<AccountMeterUsageSearchResults, 'data'> {
  return requestPages({
    method: 'searchAccountMeterUsage',
    initial: parameters,
    key: 'data',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<AccountMeterUsageSearchResults> = {
        url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/usage/search`,
        method: 'POST',
        body: {
          filters: parameters.filters,
        },
        schema: AccountMeterUsageSearchResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns configured limits for the requested account IDs in request order, including one item per duplicate ID.
 *
 * - Accounts without a limit are omitted from the response.
 * - If any account ID is malformed, the entire request is rejected with `invalid-account`.
 * - If the results can’t be retrieved right now, the request returns `service-unavailable` and no results.
 *
 * Learn how to check usage and limits in batches with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/check-usage-and-limits-in-batches/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export function searchAccountMeterLimits(
  client: Client,
  parameters: SearchAccountMeterLimits,
  options?: RequestOptions,
): PageRequest<AccountMeterLimitSearchResults, 'data'> {
  return requestPages({
    method: 'searchAccountMeterLimits',
    initial: parameters,
    key: 'data',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<AccountMeterLimitSearchResults> = {
        url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/limits/search`,
        method: 'POST',
        body: {
          filters: parameters.filters,
        },
        schema: AccountMeterLimitSearchResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Lists configured account limits.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export function listAccountMeterLimits(
  client: Client,
  parameters: ListAccountMeterLimits,
  options?: RequestOptions,
): PageRequest<UbpLimitPage, 'data'> {
  return requestPages({
    method: 'listAccountMeterLimits',
    initial: parameters,
    key: 'data',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<UbpLimitPage> = {
        url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/limits`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          cursor: parameters.cursor,
        },
        schema: UbpLimitPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Sets limits for multiple accounts in a single batch (between 1 and 50 rows).
 *
 * - Duplicate account IDs cause the entire request to be rejected before any writes occur.
 * - Rows apply independently, and processed batches always return `207`, even when all rows succeed.
 * - Results preserve the request order. Each item returns a `status` of `SUCCESS` (with `result`) or `FAILURE` (with
 *   `error`). The `status` field represents the row outcome. It isn’t an HTTP status code.
 * - Accounts that don't exist fail their respective rows with `404` (`account-not-found`).
 * - If a request returns `503`, partial writes may have occurred; retrying the batch with the same absolute limits is
 *   safe (idempotent).
 *
 * Learn how to set limits for multiple accounts in one request with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/set-limits-for-multiple-accounts/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `write:meters:admin`
 */
export async function setAccountMeterLimits(
  client: Client,
  parameters: SetAccountMeterLimits,
  options?: RequestOptions,
): Promise<UbpSetLimitsResponse> {
  const config: SendRequestOptions<UbpSetLimitsResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/limits`,
    method: 'PUT',
    body: {
      rows: parameters.rows,
    },
    schema: UbpSetLimitsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes limits for multiple accounts in a single batch (between 1 and 50 rows), without deleting usage.
 *
 * - Duplicate account IDs cause the entire request to be rejected before any limits are removed.
 * - Rows apply independently, and processed batches always return `207`, even when all rows succeed.
 * - Results preserve the request order. Each item returns a `status` of `SUCCESS` or `FAILURE` (with `error`). The
 *   `status` field represents the row outcome. It isn’t an HTTP status code.
 * - A row fails with `404` (`limit-not-found`) if the account has no configured limit or doesn’t exist. A malformed
 *   account ID fails only its row with `400` (`invalid-account`).
 * - If the whole request returns `503`, some limits may already have been removed. You can safely retry the batch. A row
 *   whose limit was removed on the first attempt can return `FAILURE` with `404` (`limit-not-found`) on retry. Treat
 *   that limit as already removed and omit the row from further retries.
 * - Removing a usage limit does not bypass organization-level or system limits.
 *
 * Learn how to delete limits for multiple accounts in one request with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/delete-limits-for-multiple-accounts/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `delete:meters:admin`
 */
export async function deleteAccountMeterLimits(
  client: Client,
  parameters: DeleteAccountMeterLimits,
  options?: RequestOptions,
): Promise<UbpDeleteLimitsResponse> {
  const config: SendRequestOptions<UbpDeleteLimitsResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/limits/delete`,
    method: 'POST',
    body: {
      rows: parameters.rows,
    },
    schema: UbpDeleteLimitsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the configured limit, or `limit-not-found` if the account has no usage limit.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export async function getAccountMeterLimit(
  client: Client,
  parameters: GetAccountMeterLimit,
  options?: RequestOptions,
): Promise<UbpLimitResponse> {
  const config: SendRequestOptions<UbpLimitResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/limits/${parameters.accountId}`,
    method: 'GET',
    schema: UbpLimitResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Creates or replaces an absolute integer limit of at least 25 for an existing account.
 *
 * - Accounts that don't exist return a `404` (`account-not-found`); malformed IDs return a `400` (`invalid-account`).
 * - The request doesn't check if an account has organization membership or Atlassian app access.
 * - Setting a limit higher than the organization limit won't cause the request to fail.
 * - Repeating the same value is safe.
 *
 * Learn how to check an account's usage and raise its limit with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/check-account-usage-and-raise-limit/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `write:meters:admin`
 */
export async function setAccountMeterLimit(
  client: Client,
  parameters: SetAccountMeterLimit,
  options?: RequestOptions,
): Promise<UbpLimitResponse> {
  const config: SendRequestOptions<UbpLimitResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/limits/${parameters.accountId}`,
    method: 'PUT',
    body: {
      limit: parameters.limit,
    },
    schema: UbpLimitResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes the account's usage limit without deleting usage.
 *
 * - An account with no usage limit, including one already removed, returns `limit-not-found`.
 * - Removing a usage limit does not bypass organization-level or system limits.
 *
 * Learn how to delete an account's limit with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/delete-account-limit/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `delete:meters:admin`
 */
export async function deleteAccountMeterLimit(
  client: Client,
  parameters: DeleteAccountMeterLimit,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/limits/${parameters.accountId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Lists accounts in the current billing period with a usage above zero. The request doesn’t check that a meter supports
 * limits.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export function listAccountMeterUsage(
  client: Client,
  parameters: ListAccountMeterUsage,
  options?: RequestOptions,
): PageRequest<UbpUsagePage, 'data'> {
  return requestPages({
    method: 'listAccountMeterUsage',
    initial: parameters,
    key: 'data',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<UbpUsagePage> = {
        url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/usage`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          cursor: parameters.cursor,
        },
        schema: UbpUsagePageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns an account’s details for the current billing period, including recorded usage and any configured limit.
 *
 * - An account with no recorded usage or configured limit returns `usage` as `0`, and both `limit` and `balance` as
 *   `null`.
 * - The request doesn’t check that an account is active, or whether a meter supports limits.
 *
 * Learn how to check an account's usage and raise its limit with a detailed
 * [tutorial](https://developer.atlassian.com/cloud/admin/organization/rovo-credits/check-account-usage-and-raise-limit/).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:meters:admin`
 */
export async function getAccountMeterUsage(
  client: Client,
  parameters: GetAccountMeterUsage,
  options?: RequestOptions,
): Promise<UbpUsageResponse> {
  const config: SendRequestOptions<UbpUsageResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/meters/${parameters.meterId}/usage/${parameters.accountId}`,
    method: 'GET',
    schema: UbpUsageResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

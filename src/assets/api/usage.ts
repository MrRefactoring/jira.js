import { type PageRequest, requestPages } from '#/core/pageRequest';
import { TenantUsageResponseSchema, type TenantUsageResponse } from '../models/tenantUsageResponse';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Retrieves comprehensive usage statistics for the current tenant including total object counts and a per-schema
 * breakdown for billing and analytics.
 */
export function getTenantUsageInfo(
  client: Client,
  options?: RequestOptions,
): PageRequest<TenantUsageResponse, 'perSchemaUsageInfo'> {
  return requestPages({
    method: 'getTenantUsageInfo',
    initial: undefined,
    key: 'perSchemaUsageInfo',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<TenantUsageResponse> = {
        url: '/usage',
        method: 'GET',
        schema: TenantUsageResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

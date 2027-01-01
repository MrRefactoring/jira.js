import { type PageRequest, requestPages } from '#/core/pageRequest';
import { StatusJsonSchema, type StatusJson } from '../models/statusJson';
import { PageStatusJsonSchema } from '../models/pageStatusJson';
import type { Page } from '../models/page';
import type { GetPaginatedStatuses } from '../parameters/getPaginatedStatuses';
import type { GetStatus } from '../parameters/getStatus';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Returns a list of all statuses */
export function getStatuses(client: Client, options?: RequestOptions): PageRequest<StatusJson[]> {
  return requestPages({
    method: 'getStatuses',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<StatusJson[]> = {
        url: '/rest/api/2/status',
        method: 'GET',
        schema: z.array(StatusJsonSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns paginated list of filtered statuses
 *
 * @experimental
 */
export function getPaginatedStatuses(
  client: Client,
  parameters?: GetPaginatedStatuses,
  options?: RequestOptions,
): PageRequest<Page<StatusJson>, 'values'> {
  return requestPages({
    method: 'getPaginatedStatuses',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<StatusJson>> = {
        url: '/rest/api/2/status/page',
        method: 'GET',
        searchParams: {
          issueTypeIds: parameters?.issueTypeIds,
          maxResults: parameters?.maxResults,
          query: parameters?.query,
          projectIds: parameters?.projectIds,
          startAt: parameters?.startAt,
        },
        schema: PageStatusJsonSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns a full representation of the Status having the given id or name. */
export async function getStatus(client: Client, parameters: GetStatus, options?: RequestOptions): Promise<StatusJson> {
  const config: SendRequestOptions<StatusJson> = {
    url: `/rest/api/2/status/${encodeURIComponent(parameters.idOrName)}`,
    method: 'GET',
    schema: StatusJsonSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

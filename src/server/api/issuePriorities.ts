import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PriorityJsonSchema, type PriorityJson } from '../models/priorityJson';
import { PagePriorityJsonSchema } from '../models/pagePriorityJson';
import type { Page } from '../models/page';
import type { GetPrioritiesPaginated } from '../parameters/getPrioritiesPaginated';
import type { GetPriority } from '../parameters/getPriority';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Returns a list of all issue priorities */
export function getPriorities(client: Client, options?: RequestOptions): PageRequest<PriorityJson[]> {
  return requestPages({
    method: 'getPriorities',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<PriorityJson[]> = {
        url: '/rest/api/2/priority',
        method: 'GET',
        schema: z.array(PriorityJsonSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns a page with list of issue priorities whose names (or their translations) match query */
export function getPrioritiesPaginated(
  client: Client,
  parameters?: GetPrioritiesPaginated,
  options?: RequestOptions,
): PageRequest<Page<PriorityJson>, 'values'> {
  return requestPages({
    method: 'getPrioritiesPaginated',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<PriorityJson>> = {
        url: '/rest/api/2/priority/page',
        method: 'GET',
        searchParams: {
          maxResults: parameters?.maxResults,
          query: parameters?.query,
          projectIds: parameters?.projectIds,
          startAt: parameters?.startAt,
        },
        schema: PagePriorityJsonSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns an issue priority */
export async function getPriority(
  client: Client,
  parameters: GetPriority,
  options?: RequestOptions,
): Promise<PriorityJson> {
  const config: SendRequestOptions<PriorityJson> = {
    url: `/rest/api/2/priority/${encodeURIComponent(parameters.id)}`,
    method: 'GET',
    schema: PriorityJsonSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

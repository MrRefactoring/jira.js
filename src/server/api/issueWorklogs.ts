import { type PageRequest, requestPages } from '#/core/pageRequest';
import { WorklogChangedSinceSchema, type WorklogChangedSince } from '../models/worklogChangedSince';
import { WorklogSchema, type Worklog } from '../models/worklog';
import type { GetIdsOfWorklogsDeletedSince } from '../parameters/getIdsOfWorklogsDeletedSince';
import type { GetWorklogsForIds } from '../parameters/getWorklogsForIds';
import type { GetIdsOfWorklogsModifiedSince } from '../parameters/getIdsOfWorklogsModifiedSince';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns worklogs id and delete time of worklogs that was deleted since given time. The returns set of worklogs is
 * limited to 1000 elements. This API will not return worklogs deleted during last minute.
 */
export function getIdsOfWorklogsDeletedSince(
  client: Client,
  parameters?: GetIdsOfWorklogsDeletedSince,
  options?: RequestOptions,
): PageRequest<WorklogChangedSince, 'values'> {
  return requestPages({
    method: 'getIdsOfWorklogsDeletedSince',
    initial: parameters,
    key: 'values',
    strategy: 'since',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorklogChangedSince> = {
        url: '/rest/api/2/worklog/deleted',
        method: 'GET',
        searchParams: {
          since: parameters?.since,
        },
        schema: WorklogChangedSinceSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns worklogs for given worklog ids. Only worklogs to which the calling user has permissions, will be included in
 * the result. The returns set of worklogs is limited to 1000 elements.
 */
export function getWorklogsForIds(
  client: Client,
  parameters: GetWorklogsForIds,
  options?: RequestOptions,
): PageRequest<Worklog[]> {
  return requestPages({
    method: 'getWorklogsForIds',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Worklog[]> = {
        url: '/rest/api/2/worklog/list',
        method: 'POST',
        body: {
          ids: parameters.ids,
        },
        schema: z.array(WorklogSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns worklogs id and update time of worklogs that was updated since given time. The returns set of worklogs is
 * limited to 1000 elements. This API will not return worklogs updated during last minute.
 */
export function getIdsOfWorklogsModifiedSince(
  client: Client,
  parameters?: GetIdsOfWorklogsModifiedSince,
  options?: RequestOptions,
): PageRequest<WorklogChangedSince, 'values'> {
  return requestPages({
    method: 'getIdsOfWorklogsModifiedSince',
    initial: parameters,
    key: 'values',
    strategy: 'since',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorklogChangedSince> = {
        url: '/rest/api/2/worklog/updated',
        method: 'GET',
        searchParams: {
          since: parameters?.since,
        },
        schema: WorklogChangedSinceSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

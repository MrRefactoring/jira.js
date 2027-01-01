import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PagedAssetsWorkspaceSchema } from '../models/pagedAssetsWorkspace';
import type { Page } from '../models/page';
import type { AssetsWorkspace } from '../models/assetsWorkspace';
import { PagedInsightWorkspaceSchema } from '../models/pagedInsightWorkspace';
import type { InsightWorkspace } from '../models/insightWorkspace';
import type { GetAssetsWorkspaces } from '../parameters/getAssetsWorkspaces';
import type { GetInsightWorkspaces } from '../parameters/getInsightWorkspaces';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a list of Assets workspace IDs. Include a workspace ID in the path to access the [Assets REST
 * APIs](https://developer.atlassian.com/cloud/assets/rest).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Any
 */
export function getAssetsWorkspaces(
  client: Client,
  parameters?: GetAssetsWorkspaces,
  options?: RequestOptions,
): PageRequest<Page<AssetsWorkspace>, 'values'> {
  return requestPages({
    method: 'getAssetsWorkspaces',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<AssetsWorkspace>> = {
        url: '/rest/servicedeskapi/assets/workspace',
        method: 'GET',
        searchParams: {
          start: parameters?.start,
          limit: parameters?.limit,
        },
        schema: PagedAssetsWorkspaceSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * @deprecated This endpoint is deprecated, please use /assets/workspace/. In this library that is
 *   `getAssetsWorkspaces`.
 */
export function getInsightWorkspaces(
  client: Client,
  parameters?: GetInsightWorkspaces,
  options?: RequestOptions,
): PageRequest<Page<InsightWorkspace>, 'values'> {
  return requestPages({
    method: 'getInsightWorkspaces',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<InsightWorkspace>> = {
        url: '/rest/servicedeskapi/insight/workspace',
        method: 'GET',
        searchParams: {
          start: parameters?.start,
          limit: parameters?.limit,
        },
        schema: PagedInsightWorkspaceSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

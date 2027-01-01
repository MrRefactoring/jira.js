import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageDataResponseV2Schema, type PageDataResponseV2 } from '../models/pageDataResponseV2';
import type { QueryWorkspaces } from '../parameters/queryWorkspaces';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * A workspace refers to a specific instance of an Atlassian product that is accessed through a unique URL. Whenever a
 * user initiates or adds a new product instance, it results in the creation of a distinct workspace.
 *
 * This API will:
 *
 * - Return a paginated list of workspaces in a given org
 * - Return more details about an organization's products (including product URL).
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:workspaces:admin`
 */
export function queryWorkspaces(
  client: Client,
  parameters: QueryWorkspaces,
  options?: RequestOptions,
): PageRequest<PageDataResponseV2, 'data'> {
  return requestPages({
    method: 'queryWorkspaces',
    initial: parameters,
    key: 'data',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageDataResponseV2> = {
        url: `/admin/v2/orgs/${parameters.orgId}/workspaces`,
        method: 'POST',
        body: {
          query: parameters.query,
          limit: parameters.limit,
          sort: parameters.sort,
          cursor: parameters.cursor,
        },
        schema: PageDataResponseV2Schema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

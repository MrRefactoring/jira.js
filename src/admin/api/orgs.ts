import { type PageRequest, requestPages } from '#/core/pageRequest';
import { OrgPageSchema, type OrgPage } from '../models/orgPage';
import { OrgSchema, type Org } from '../models/org';
import type { GetOrgs } from '../parameters/getOrgs';
import type { GetOrgById } from '../parameters/getOrgById';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns a list of your organizations (based on your API key). */
export function getOrgs(client: Client, parameters?: GetOrgs, options?: RequestOptions): PageRequest<OrgPage, 'data'> {
  return requestPages({
    method: 'getOrgs',
    initial: parameters,
    key: 'data',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<OrgPage> = {
        url: '/admin/v1/orgs',
        method: 'GET',
        searchParams: {
          cursor: parameters?.cursor,
        },
        schema: OrgPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns information about a single organization by ID
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:orgs:admin`
 */
export async function getOrgById(client: Client, parameters: GetOrgById, options?: RequestOptions): Promise<Org> {
  const config: SendRequestOptions<Org> = {
    url: `/admin/v1/orgs/${parameters.orgId}`,
    method: 'GET',
    schema: OrgSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

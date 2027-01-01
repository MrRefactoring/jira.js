import { type PageRequest, requestPages } from '#/core/pageRequest';
import { WorkspaceDataPolicySchema, type WorkspaceDataPolicy } from '../models/workspaceDataPolicy';
import { ProjectDataPoliciesSchema, type ProjectDataPolicies } from '../models/projectDataPolicies';
import type { GetPolicies } from '../parameters/getPolicies';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns data policy for the workspace. */
export async function getPolicy(client: Client, options?: RequestOptions): Promise<WorkspaceDataPolicy> {
  const config: SendRequestOptions<WorkspaceDataPolicy> = {
    url: '/rest/api/3/data-policy',
    method: 'GET',
    schema: WorkspaceDataPolicySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns data policies for the projects specified in the request. */
export function getPolicies(
  client: Client,
  parameters?: GetPolicies,
  options?: RequestOptions,
): PageRequest<ProjectDataPolicies, 'projectDataPolicies'> {
  return requestPages({
    method: 'getPolicies',
    initial: parameters,
    key: 'projectDataPolicies',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ProjectDataPolicies> = {
        url: '/rest/api/3/data-policy/project',
        method: 'GET',
        searchParams: {
          ids: parameters?.ids,
        },
        schema: ProjectDataPoliciesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import {
  ContainerForProjectFeaturesSchema,
  type ContainerForProjectFeatures,
} from '../models/containerForProjectFeatures';
import type { GetFeaturesForProject } from '../parameters/getFeaturesForProject';
import type { ToggleFeatureForProject } from '../parameters/toggleFeatureForProject';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns the list of features for a project. */
export function getFeaturesForProject(
  client: Client,
  parameters: GetFeaturesForProject,
  options?: RequestOptions,
): PageRequest<ContainerForProjectFeatures, 'features'> {
  return requestPages({
    method: 'getFeaturesForProject',
    initial: parameters,
    key: 'features',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ContainerForProjectFeatures> = {
        url: `/rest/api/3/project/${parameters.projectIdOrKey}/features`,
        method: 'GET',
        schema: ContainerForProjectFeaturesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Sets the state of a project feature. */
export async function toggleFeatureForProject(
  client: Client,
  parameters: ToggleFeatureForProject,
  options?: RequestOptions,
): Promise<ContainerForProjectFeatures> {
  const config: SendRequestOptions<ContainerForProjectFeatures> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/features/${parameters.featureKey}`,
    method: 'PUT',
    body: {
      state: parameters.state,
    },
    schema: ContainerForProjectFeaturesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

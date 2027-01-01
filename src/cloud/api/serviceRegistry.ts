import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ServiceRegistrySchema, type ServiceRegistry } from '../models/serviceRegistry';
import type { GetServices } from '../parameters/getServices';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Retrieve the attributes of given service registries.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Only
 * Connect apps can make this request and the servicesIds belong to the tenant you are requesting
 *
 * @experimental
 */
export function getServices(
  client: Client,
  parameters: GetServices,
  options?: RequestOptions,
): PageRequest<ServiceRegistry[]> {
  return requestPages({
    method: 'getServices',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ServiceRegistry[]> = {
        url: '/rest/atlassian-connect/1/service-registry',
        method: 'GET',
        searchParams: {
          serviceIds: parameters.serviceIds,
        },
        schema: z.array(ServiceRegistrySchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

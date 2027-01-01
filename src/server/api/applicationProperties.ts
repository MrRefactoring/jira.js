import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ApplicationPropertySchema, type ApplicationProperty } from '../models/applicationProperty';
import type { GetApplicationProperties } from '../parameters/getApplicationProperties';
import type { SetPropertyViaRestfulTable } from '../parameters/setPropertyViaRestfulTable';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Returns an application property. */
export function getApplicationProperties(
  client: Client,
  parameters?: GetApplicationProperties,
  options?: RequestOptions,
): PageRequest<ApplicationProperty[]> {
  return requestPages({
    method: 'getApplicationProperties',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ApplicationProperty[]> = {
        url: '/rest/api/2/application-properties',
        method: 'GET',
        searchParams: {
          permissionLevel: parameters?.permissionLevel,
          keyFilter: parameters?.keyFilter,
          key: parameters?.key,
        },
        schema: z.array(ApplicationPropertySchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns the properties that are displayed on the "General Configuration > Advanced Settings" page. */
export function getAdvancedSettings(client: Client, options?: RequestOptions): PageRequest<ApplicationProperty[]> {
  return requestPages({
    method: 'getAdvancedSettings',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<ApplicationProperty[]> = {
        url: '/rest/api/2/application-properties/advanced-settings',
        method: 'GET',
        schema: z.array(ApplicationPropertySchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Update an application property via PUT. The "value" field present in the PUT will override the existing value. */
export async function setPropertyViaRestfulTable(
  client: Client,
  parameters: SetPropertyViaRestfulTable,
  options?: RequestOptions,
): Promise<ApplicationProperty> {
  const config: SendRequestOptions<ApplicationProperty> = {
    url: `/rest/api/2/application-properties/${encodeURIComponent(parameters.id)}`,
    method: 'PUT',
    body: parameters.body,
    schema: ApplicationPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

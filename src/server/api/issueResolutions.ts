import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ResolutionJsonSchema, type ResolutionJson } from '../models/resolutionJson';
import { PageResolutionJsonSchema } from '../models/pageResolutionJson';
import type { Page } from '../models/page';
import type { GetPaginatedResolutions } from '../parameters/getPaginatedResolutions';
import type { GetResolution } from '../parameters/getResolution';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Returns a list of all resolutions. */
export function getResolutions(client: Client, options?: RequestOptions): PageRequest<ResolutionJson[]> {
  return requestPages({
    method: 'getResolutions',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<ResolutionJson[]> = {
        url: '/rest/api/2/resolution',
        method: 'GET',
        schema: z.array(ResolutionJsonSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns paginated list of filtered resolutions.
 *
 * @experimental
 */
export function getPaginatedResolutions(
  client: Client,
  parameters?: GetPaginatedResolutions,
  options?: RequestOptions,
): PageRequest<Page<ResolutionJson>, 'values'> {
  return requestPages({
    method: 'getPaginatedResolutions',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ResolutionJson>> = {
        url: '/rest/api/2/resolution/page',
        method: 'GET',
        searchParams: {
          maxResults: parameters?.maxResults,
          query: parameters?.query,
          startAt: parameters?.startAt,
        },
        schema: PageResolutionJsonSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns a resolution. */
export async function getResolution(
  client: Client,
  parameters: GetResolution,
  options?: RequestOptions,
): Promise<ResolutionJson> {
  const config: SendRequestOptions<ResolutionJson> = {
    url: `/rest/api/2/resolution/${encodeURIComponent(parameters.id)}`,
    method: 'GET',
    schema: ResolutionJsonSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

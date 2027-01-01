import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageStringSchema, type PageString } from '../models/pageString';
import type { GetAllLabels } from '../parameters/getAllLabels';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of labels. */
export function getAllLabels(
  client: Client,
  parameters?: GetAllLabels,
  options?: RequestOptions,
): PageRequest<PageString, 'values'> {
  return requestPages({
    method: 'getAllLabels',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageString> = {
        url: '/rest/api/3/label',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          query: parameters?.query,
          scope: parameters?.scope,
        },
        schema: PageStringSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { DataClassificationLevelsSchema, type DataClassificationLevels } from '../models/dataClassificationLevels';
import type { GetDataClassificationLevels } from '../parameters/getDataClassificationLevels';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns all classification levels.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export function getDataClassificationLevels(
  client: Client,
  parameters?: GetDataClassificationLevels,
  options?: RequestOptions,
): PageRequest<DataClassificationLevels, 'classifications'> {
  return requestPages({
    method: 'getDataClassificationLevels',
    initial: parameters,
    key: 'classifications',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DataClassificationLevels> = {
        url: '/rest/api/3/classification-levels',
        method: 'GET',
        searchParams: {
          status: parameters?.status,
          orderBy: parameters?.orderBy,
        },
        schema: DataClassificationLevelsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

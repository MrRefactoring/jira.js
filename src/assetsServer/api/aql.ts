import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ObjectListResultSchema, type ObjectListResult } from '../models/objectListResult';
import type { FindObjects } from '../parameters/findObjects';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Find objects using AQL. */
export function findObjects(
  client: Client,
  parameters?: FindObjects,
  options?: RequestOptions,
): PageRequest<ObjectListResult, 'objectEntries'> {
  return requestPages({
    method: 'findObjects',
    initial: parameters,
    key: 'objectEntries',
    strategy: 'page',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ObjectListResult> = {
        url: '/rest/assets/1.0/aql/objects',
        method: 'GET',
        searchParams: {
          includeAttributesDeep: parameters?.includeAttributesDeep,
          xoauth_requestor_id: parameters?.xoauth_requestor_id,
          includeTypeAttributes: parameters?.includeTypeAttributes,
          resultPerPage: parameters?.resultPerPage,
          includeAttributes: parameters?.includeAttributes,
          qlQuery: parameters?.qlQuery,
          page: parameters?.page,
          includeExtendedInfo: parameters?.includeExtendedInfo,
        },
        schema: ObjectListResultSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { EventActionPageSchema, type EventActionPage } from '../models/eventActionPage';
import type { GetEventActions } from '../parameters/getEventActions';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the event actions available for the workspace. The application is inferred from the workspace ARI supplied in
 * the request path.
 */
export function getEventActions(
  client: Client,
  parameters: GetEventActions,
  options?: RequestOptions,
): PageRequest<EventActionPage, 'data'> {
  return requestPages({
    method: 'getEventActions',
    initial: parameters,
    key: 'data',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<EventActionPage> = {
        url: `/audit-log/v1/workspaces/${encodeURIComponent(parameters.workspaceId)}/event-actions`,
        method: 'GET',
        headers: {
          'Accept-Language': parameters['Accept-Language'],
        },
        schema: EventActionPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

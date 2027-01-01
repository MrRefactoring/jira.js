import { type PageRequest, requestPages } from '#/core/pageRequest';
import { WorkspaceEventPageSchema, type WorkspaceEventPage } from '../models/workspaceEventPage';
import type { GetWorkspaceEvents } from '../parameters/getWorkspaceEvents';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a cursor-paginated page of events for a Jira or Confluence workspace. Actor and location objects are ORed
 * within their arrays, while properties within one object are ANDed. Other repeated values within one filter are ORed,
 * and different filters are ANDed.
 */
export function getWorkspaceEvents(
  client: Client,
  parameters: GetWorkspaceEvents,
  options?: RequestOptions,
): PageRequest<WorkspaceEventPage, 'data'> {
  return requestPages({
    method: 'getWorkspaceEvents',
    initial: parameters,
    key: 'data',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorkspaceEventPage> = {
        url: `/audit-log/v1/workspaces/${encodeURIComponent(parameters.workspaceId)}/events`,
        method: 'GET',
        headers: {
          'Accept-Language': parameters['Accept-Language'],
        },
        searchParams: {
          from: parameters.from,
          to: parameters.to,
          action: parameters.action,
          actors: parameters.actors && JSON.stringify(parameters.actors),
          ip: parameters.ip,
          locations: parameters.locations && JSON.stringify(parameters.locations),
          q: parameters.q,
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: WorkspaceEventPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

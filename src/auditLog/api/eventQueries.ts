import { EventQueryFiltersSchema } from '../models/eventQueryFilters';
import { type PageRequest, requestPages } from '#/core/pageRequest';
import { EventQueryPageSchema, type EventQueryPage } from '../models/eventQueryPage';
import { EventQueryEnvelopeSchema, type EventQueryEnvelope } from '../models/eventQueryEnvelope';
import { WorkspaceEventPageSchema, type WorkspaceEventPage } from '../models/workspaceEventPage';
import type { ListWorkspaceEventQueries } from '../parameters/listWorkspaceEventQueries';
import type { CreateWorkspaceEventQuery } from '../parameters/createWorkspaceEventQuery';
import type { GetWorkspaceEventQuery } from '../parameters/getWorkspaceEventQuery';
import type { GetWorkspaceEventQueryResults } from '../parameters/getWorkspaceEventQueryResults';
import type { CancelWorkspaceEventQuery } from '../parameters/cancelWorkspaceEventQuery';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns event queries visible to the caller in the workspace. */
export function listWorkspaceEventQueries(
  client: Client,
  parameters: ListWorkspaceEventQueries,
  options?: RequestOptions,
): PageRequest<EventQueryPage, 'data'> {
  return requestPages({
    method: 'listWorkspaceEventQueries',
    initial: parameters,
    key: 'data',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<EventQueryPage> = {
        url: `/audit-log/v1/workspaces/${encodeURIComponent(parameters.workspaceId)}/event-queries`,
        method: 'GET',
        searchParams: {
          cursor: parameters.cursor,
          limit: parameters.limit,
        },
        schema: EventQueryPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates and queues an asynchronous workspace event query. The `from` and `to` filters must either both be supplied or
 * both be omitted.
 */
export async function createWorkspaceEventQuery(
  client: Client,
  parameters: CreateWorkspaceEventQuery,
  options?: RequestOptions,
): Promise<EventQueryEnvelope> {
  const config: SendRequestOptions<EventQueryEnvelope> = {
    url: `/audit-log/v1/workspaces/${encodeURIComponent(parameters.workspaceId)}/event-queries`,
    method: 'POST',
    body: {
      filters: EventQueryFiltersSchema.parse(parameters.filters),
    },
    schema: EventQueryEnvelopeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns the current status and details of an event query. */
export async function getWorkspaceEventQuery(
  client: Client,
  parameters: GetWorkspaceEventQuery,
  options?: RequestOptions,
): Promise<EventQueryEnvelope> {
  const config: SendRequestOptions<EventQueryEnvelope> = {
    url: `/audit-log/v1/workspaces/${encodeURIComponent(parameters.workspaceId)}/event-queries/${encodeURIComponent(parameters.queryId)}`,
    method: 'GET',
    schema: EventQueryEnvelopeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a page of results for a completed event query. While the query is queued or in progress, the response is `202
 * Accepted` with a `Retry-After` header.
 */
export async function getWorkspaceEventQueryResults(
  client: Client,
  parameters: GetWorkspaceEventQueryResults,
  options?: RequestOptions,
): Promise<WorkspaceEventPage | undefined> {
  const config: SendRequestOptions<WorkspaceEventPage> = {
    url: `/audit-log/v1/workspaces/${encodeURIComponent(parameters.workspaceId)}/event-queries/${encodeURIComponent(parameters.queryId)}/results`,
    method: 'GET',
    headers: {
      'Accept-Language': parameters['Accept-Language'],
    },
    searchParams: {
      cursor: parameters.cursor,
      limit: parameters.limit,
    },
    schema: WorkspaceEventPageSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Cancels an event query that has not reached a terminal state. */
export async function cancelWorkspaceEventQuery(
  client: Client,
  parameters: CancelWorkspaceEventQuery,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/audit-log/v1/workspaces/${encodeURIComponent(parameters.workspaceId)}/event-queries/${encodeURIComponent(parameters.queryId)}/cancel`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { EventPageSchema, type EventPage } from '../models/eventPage';
import { PollingEventPageSchema, type PollingEventPage } from '../models/pollingEventPage';
import { EventSchema, type Event } from '../models/event';
import { EventActionsSchema, type EventActions } from '../models/eventActions';
import type { GetEvents } from '../parameters/getEvents';
import type { PollEvents } from '../parameters/pollEvents';
import type { GetEventById } from '../parameters/getEventById';
import type { GetEventActions } from '../parameters/getEventActions';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a filtered list of audit log events for an organization. Use this endpoint for more granular and detailed
 * querying.
 *
 * If you simply need to paginate through all events, consider using the
 * [/events-stream](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-events/#api-v1-orgs-orgid-events-stream-get)
 * endpoint.
 *
 * These rate limits for this endpoint be lowered effective end of May 2025 as follows:
 *
 * - _Rate limit per user_: _10_ requests per minute
 * - _Rate limit per API path_: _10_ requests per minute
 *
 * Please migrate to the polling API to guarantee uninterrupted service for use cases involving a high request rate.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:events:admin`
 */
export function getEvents(
  client: Client,
  parameters: GetEvents,
  options?: RequestOptions,
): PageRequest<EventPage, 'data'> {
  return requestPages({
    method: 'getEvents',
    initial: parameters,
    key: 'data',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<EventPage> = {
        url: `/admin/v1/orgs/${parameters.orgId}/events`,
        method: 'GET',
        searchParams: {
          cursor: parameters.cursor,
          q: parameters.q,
          from: parameters.from,
          to: parameters.to,
          action: parameters.action,
          actor: Array.isArray(parameters.actor) ? parameters.actor.join(',') : parameters.actor,
          ip: Array.isArray(parameters.ip) ? parameters.ip.join(',') : parameters.ip,
          product: Array.isArray(parameters.product) ? parameters.product.join(',') : parameters.product,
          location: parameters.location,
          limit: parameters.limit,
        },
        schema: EventPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a paginated list of audit logs events for an organization. Use this endpoint if you want to retrieve events
 * in a simple, paginated manner with time-based filtering.
 *
 * If you need more advanced filtering, refer to the
 * [/events](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-events/#api-v1-orgs-orgid-events-get)
 * endpoint.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:events:admin`
 */
export function pollEvents(
  client: Client,
  parameters: PollEvents,
  options?: RequestOptions,
): PageRequest<PollingEventPage, 'data'> {
  return requestPages({
    method: 'pollEvents',
    initial: parameters,
    key: 'data',
    strategy: 'poll',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PollingEventPage> = {
        url: `/admin/v1/orgs/${parameters.orgId}/events-stream`,
        method: 'GET',
        searchParams: {
          cursor: parameters.cursor,
          from: parameters.from,
          to: parameters.to,
          limit: parameters.limit,
          sortOrder: parameters.sortOrder,
        },
        schema: PollingEventPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * **This API is deprecated. Requests to it fail starting December 21, 2026.** Use the [Get events
 * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-events/#api-v1-orgs-orgid-events-get)
 * or the [Poll events
 * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-events/#api-v1-orgs-orgid-events-stream-get)
 * instead; both return the same event fields. See [Migrate from the single-event
 * lookup](https://developer.atlassian.com/cloud/admin/organization/event-by-id-deprecation/) for guidance.
 *
 * Returns information about a single event by ID.
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:events:admin`
 *
 * @deprecated Requests start failing on December 21, 2026. Use `getEvents` or `pollEvents`.
 */
export async function getEventById(client: Client, parameters: GetEventById, options?: RequestOptions): Promise<Event> {
  const config: SendRequestOptions<Event> = {
    url: `/admin/v1/orgs/${parameters.orgId}/events/${parameters.eventId}`,
    method: 'GET',
    schema: EventSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns information localized event actions
 *
 * #### Scopes
 *
 * **[Authorization scopes](https://developer.atlassian.com/cloud/admin/scopes/) required:** `read:events:admin`
 */
export function getEventActions(
  client: Client,
  parameters: GetEventActions,
  options?: RequestOptions,
): PageRequest<EventActions, 'data'> {
  return requestPages({
    method: 'getEventActions',
    initial: parameters,
    key: 'data',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<EventActions> = {
        url: `/admin/v1/orgs/${parameters.orgId}/event-actions`,
        method: 'GET',
        schema: EventActionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

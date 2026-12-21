import { type PageRequest, requestPages } from '#/core/pageRequest';
import { TicketsSchema, type Tickets } from '../models/tickets';
import type { FindObjectTickets } from '../parameters/findObjectTickets';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Relation between Jira issues and Assets objects */
export function findObjectTickets(
  client: Client,
  parameters: FindObjectTickets,
  options?: RequestOptions,
): PageRequest<Tickets, 'tickets'> {
  return requestPages(
    'findObjectTickets',
    parameters,
    'tickets',
    'single',
    async parameters => {
      const config: SendRequestOptions<Tickets> = {
        url: `/objectconnectedtickets/${parameters.objectId}/tickets`,
        method: 'GET',
        searchParams: {
          filterId: parameters.filterId,
          filterCloudId: parameters.filterCloudId,
        },
        schema: TicketsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

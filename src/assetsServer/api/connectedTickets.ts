import { type PageRequest, requestPages } from '#/core/pageRequest';
import { TicketsSchema, type Tickets } from '../models/tickets';
import type { FindObjectTickets } from '../parameters/findObjectTickets';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Retrieve all tickets connected to the specified object. */
export function findObjectTickets(
  client: Client,
  parameters: FindObjectTickets,
  options?: RequestOptions,
): PageRequest<Tickets, 'tickets'> {
  return requestPages({
    method: 'findObjectTickets',
    initial: parameters,
    key: 'tickets',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Tickets> = {
        url: `/rest/assets/1.0/objectconnectedtickets/${parameters.id}/tickets`,
        method: 'GET',
        searchParams: {
          filterId: parameters.filterId,
          xoauth_requestor_id: parameters.xoauth_requestor_id,
          limit: parameters.limit,
        },
        schema: TicketsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

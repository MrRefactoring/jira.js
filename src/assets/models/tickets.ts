import { z } from 'zod';
import { apiObject } from '#/core';
import { TicketSchema } from './ticket';

/** A list of connected issues */
export const TicketsSchema = apiObject({
  tickets: z.array(TicketSchema).optional(),
  /** A JQL query that finds all connected issues on the primary Jira site of the Assets workspace. */
  allTicketsQuery: z.string(),
  /**
   * A map from Jira cloudId to a JQL query that finds all connected issues on that site. Returned when the Assets
   * workspace is part of a Unit with multiple connected Jira sites. Sites with no connected issues are omitted;
   * defaults to an empty object.
   */
  allTicketsQueryBySite: z.record(z.string(), z.string()).optional(),
});

export type Tickets = z.infer<typeof TicketsSchema>;

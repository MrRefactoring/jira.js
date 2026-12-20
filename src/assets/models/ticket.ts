import { z } from 'zod';
import { apiObject } from '#/core';
import { TicketStatusSchema } from './ticketStatus';
import { TicketTypeSchema } from './ticketType';
import { TicketPrioritySchema } from './ticketPriority';

export const TicketSchema = apiObject({
  workspaceId: z.string(),
  globalId: z.string(),
  key: z.string().optional(),
  id: z.string(),
  reporter: z.string(),
  created: z.coerce.date(),
  updated: z.coerce.date(),
  title: z.string().optional(),
  status: TicketStatusSchema.optional(),
  type: TicketTypeSchema,
  priority: TicketPrioritySchema,
  /**
   * The cloudId of the Jira site that hosts this issue. Returned when the Assets workspace is part of a Unit with
   * multiple connected Jira sites.
   */
  cloudId: z.string().optional(),
  /**
   * The full base URL of the Jira site that hosts this issue (e.g. https://site-b.atlassian.net). Use this to render
   * issue links and icons against the correct tenant in a Units context.
   */
  siteUrl: z.string().optional(),
});

export type Ticket = z.infer<typeof TicketSchema>;

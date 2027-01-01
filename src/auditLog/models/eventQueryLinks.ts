import { z } from 'zod';
import { apiObject } from '#/core';

export const EventQueryLinksSchema = apiObject({
  /** Absolute public API URL for retrieving this query. */
  self: z.url(),
  /** Absolute public API URL for retrieving this query's results. */
  results: z.url(),
  /** Absolute public API URL for cancelling this query. */
  cancel: z.url(),
});

export type EventQueryLinks = z.infer<typeof EventQueryLinksSchema>;

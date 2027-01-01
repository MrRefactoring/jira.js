import { z } from 'zod';
import { EventTimeInputSchema } from '../models';

export const GetWorkspaceEventsSchema = z.object({
  /** Earliest event time, as Unix epoch milliseconds or an ISO-8601 timestamp. */
  from: EventTimeInputSchema.optional(),
  /** Latest event time, as Unix epoch milliseconds or an ISO-8601 timestamp. */
  to: EventTimeInputSchema.optional(),
  /** Event action identifier. Repeat the query parameter to request more than one action. */
  action: z.array(z.string()).optional(),
  /**
   * A non-repeatable, URL-percent-encoded JSON array of actor objects. Objects are ORed; populated properties within
   * one object are ANDed and matched exactly.
   */
  actors: z
    .array(
      z.object({
        /** Atlassian account or application actor identifier. */
        id: z.string().optional(),
        /** Human-readable actor name. */
        name: z.string().optional(),
        /** Actor email address. */
        email: z.string().optional(),
      }),
    )
    .optional(),
  /** Actor IP address. Repeat the query parameter for up to 10 addresses. */
  ip: z.array(z.string()).optional(),
  /**
   * A non-repeatable, URL-percent-encoded JSON array of location objects. Objects are ORed; populated properties within
   * one object are ANDed and matched exactly.
   */
  locations: z
    .array(
      z.object({
        /** City name. */
        city: z.string().optional(),
        /** Region or first-level administrative area name. */
        regionName: z.string().optional(),
        /** Country name. */
        countryName: z.string().optional(),
      }),
    )
    .optional(),
  /** Attribute-based search that matches the complete input against context attribute values. */
  q: z.string().optional(),
  /** Opaque pagination cursor returned by a previous request. */
  cursor: z.string().optional(),
  /** Maximum number of resources to return. */
  limit: z.number().optional(),
  /**
   * A single BCP 47 language tag used to localize display content, for example `de-DE`. Omit the header to use US
   * English. Weighted language lists and quality values are not negotiated.
   */
  'Accept-Language': z.string().optional(),
  /** Raw Jira or Confluence workspace ARI, such as `ari:cloud:jira::site/abc-123`. The client encodes the path segment. */
  workspaceId: z.string(),
});

export type GetWorkspaceEvents = z.input<typeof GetWorkspaceEventsSchema>;

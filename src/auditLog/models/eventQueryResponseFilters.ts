import { z } from 'zod';
import { apiObject } from '#/core';
import { ActorFilterArraySchema } from './actorFilterArray';
import { LocationFilterArraySchema } from './locationFilterArray';

/**
 * Canonical filters returned for an asynchronous event query. Event times are always returned as Unix epoch
 * milliseconds.
 */
export const EventQueryResponseFiltersSchema = apiObject({
  from: z.number().optional(),
  to: z.number().optional(),
  action: z.array(z.string()).optional(),
  actors: ActorFilterArraySchema.optional(),
  /** Attribute-based search that matches the complete input against context attribute values. */
  q: z.string().optional(),
  ip: z.array(z.string()).optional(),
  locations: LocationFilterArraySchema.optional(),
});

export type EventQueryResponseFilters = z.infer<typeof EventQueryResponseFiltersSchema>;

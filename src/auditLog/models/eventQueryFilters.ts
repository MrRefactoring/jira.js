import { z } from 'zod';
import { apiObject } from '#/core';
import { EventTimeInputSchema } from './eventTimeInput';
import { ActorFilterArraySchema } from './actorFilterArray';
import { LocationFilterArraySchema } from './locationFilterArray';

/** Public asynchronous event-query filters. `from` and `to` must be provided together. */
export const EventQueryFiltersSchema = apiObject({
  from: EventTimeInputSchema.optional(),
  to: EventTimeInputSchema.optional(),
  action: z.array(z.string()).optional(),
  actors: ActorFilterArraySchema.optional(),
  /** Attribute-based search that matches the complete input against context attribute values. */
  q: z.string().optional(),
  ip: z.array(z.string()).optional(),
  locations: LocationFilterArraySchema.optional(),
})
  .refine(filters => Object.values(filters).some(value => value !== undefined), 'Supply at least one event filter')
  .refine(({ from, to }) => (from === undefined) === (to === undefined), 'Supply from and to together');

export type EventQueryFilters = z.infer<typeof EventQueryFiltersSchema>;

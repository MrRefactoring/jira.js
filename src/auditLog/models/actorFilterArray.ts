import { z } from 'zod';
import { ActorFilterSchema } from './actorFilter';

/**
 * One to 10 unique actor objects. Objects are ORed; populated properties within one object are ANDed and matched
 * exactly.
 */
export const ActorFilterArraySchema = z.array(ActorFilterSchema);

export type ActorFilterArray = z.infer<typeof ActorFilterArraySchema>;

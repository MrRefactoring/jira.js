import { z } from 'zod';
import { LocationFilterSchema } from './locationFilter';

/**
 * One to 10 unique location objects. Objects are ORed; populated properties within one object are ANDed and matched
 * exactly.
 */
export const LocationFilterArraySchema = z.array(LocationFilterSchema);

export type LocationFilterArray = z.infer<typeof LocationFilterArraySchema>;

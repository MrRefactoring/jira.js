import { z } from 'zod';
import { UnmapSprintsSchema as UnmapSprintsModelSchema } from '../models';

/** @experimental */
export const UnmapSprintsSchema = z.object(UnmapSprintsModelSchema.shape);

/** @experimental */
export type UnmapSprints = z.input<typeof UnmapSprintsSchema>;

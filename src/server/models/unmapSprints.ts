import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const UnmapSprintsSchema = apiObject({
  sprintIds: z.array(z.number()).optional(),
});

/** @experimental */
export type UnmapSprints = z.infer<typeof UnmapSprintsSchema>;

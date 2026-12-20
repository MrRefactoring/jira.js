import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DuplicatePlanRequestSchema = apiObject({
  /** The plan name. */
  name: z.string(),
});

/** @experimental */
export type DuplicatePlanRequest = z.infer<typeof DuplicatePlanRequestSchema>;

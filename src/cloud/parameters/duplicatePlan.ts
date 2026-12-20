import { z } from 'zod';
import { DuplicatePlanRequestSchema } from '../models';

/** @experimental */
export const DuplicatePlanSchema = z.object(DuplicatePlanRequestSchema.shape).extend({
  /** The ID of the plan. */
  planId: z.number(),
});

/** @experimental */
export type DuplicatePlan = z.input<typeof DuplicatePlanSchema>;

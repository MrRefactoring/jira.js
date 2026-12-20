import { z } from 'zod';

/** @experimental */
export const ArchivePlanSchema = z.object({
  /** The ID of the plan. */
  planId: z.number(),
});

/** @experimental */
export type ArchivePlan = z.input<typeof ArchivePlanSchema>;

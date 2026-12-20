import { z } from 'zod';
import { apiObject } from '#/core';

export const MeterSummaryAllowanceSchema = apiObject({
  /** Included allowance plus committed packs. */
  total: z.number(),
  /** Included allowance, including usage packs. */
  included: z.number(),
  /** Allowance from active committed packs. */
  committedPacks: z.number(),
});

export type MeterSummaryAllowance = z.infer<typeof MeterSummaryAllowanceSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';
import { UbpDeleteLimitsRowSchema } from './ubpDeleteLimitsRow';

/** Duplicate account IDs reject the entire request. Invalid row fields produce per-row errors. */
export const UbpDeleteLimitsRequestSchema = apiObject({
  rows: z.array(UbpDeleteLimitsRowSchema),
});

export type UbpDeleteLimitsRequest = z.infer<typeof UbpDeleteLimitsRequestSchema>;

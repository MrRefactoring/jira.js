import { z } from 'zod';
import { apiObject } from '#/core';
import { UbpSetLimitsRowSchema } from './ubpSetLimitsRow';

/** Duplicate account IDs reject the entire request. Invalid row fields produce per-row errors. */
export const UbpSetLimitsRequestSchema = apiObject({
  rows: z.array(UbpSetLimitsRowSchema),
});

export type UbpSetLimitsRequest = z.infer<typeof UbpSetLimitsRequestSchema>;

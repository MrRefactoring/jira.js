import { z } from 'zod';
import { apiObject } from '#/core';
import { UbpSetLimitResultSchema } from './ubpSetLimitResult';

export const UbpSetLimitsResponseSchema = apiObject({
  data: z.array(UbpSetLimitResultSchema),
});

export type UbpSetLimitsResponse = z.infer<typeof UbpSetLimitsResponseSchema>;

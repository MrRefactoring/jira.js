import { z } from 'zod';
import { apiObject } from '#/core';
import { UbpDeleteLimitResultSchema } from './ubpDeleteLimitResult';

export const UbpDeleteLimitsResponseSchema = apiObject({
  data: z.array(UbpDeleteLimitResultSchema),
});

export type UbpDeleteLimitsResponse = z.infer<typeof UbpDeleteLimitsResponseSchema>;

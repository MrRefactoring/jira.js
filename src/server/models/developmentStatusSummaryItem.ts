import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusOverallSchema } from './developmentStatusOverall';

/** @experimental */
export const DevelopmentStatusSummaryItemSchema = apiObject({
  overall: DevelopmentStatusOverallSchema.optional(),
  byInstanceType: z.record(z.string(), z.any()).optional(),
});

/** @experimental */
export type DevelopmentStatusSummaryItem = z.infer<typeof DevelopmentStatusSummaryItemSchema>;

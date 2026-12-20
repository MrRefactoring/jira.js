import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusSummaryItemSchema } from './developmentStatusSummaryItem';

/** @experimental */
export const DevelopmentStatusSummarySchema = apiObject({
  errors: z.array(z.unknown()).optional(),
  configErrors: z.array(z.unknown()).optional(),
  summary: z.record(z.string(), DevelopmentStatusSummaryItemSchema).optional(),
});

/** @experimental */
export type DevelopmentStatusSummary = z.infer<typeof DevelopmentStatusSummarySchema>;

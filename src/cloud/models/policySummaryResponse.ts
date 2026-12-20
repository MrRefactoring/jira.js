import { z } from 'zod';
import { apiObject } from '#/core';
import { PolicySummarySchema } from './policySummary';

/** @experimental */
export const PolicySummaryResponseSchema = apiObject({
  isLast: z.boolean().optional(),
  maxResults: z.number().optional(),
  nextPageCursor: z.string().optional(),
  startAt: z.number().optional(),
  total: z.number().optional(),
  values: z.array(PolicySummarySchema).optional(),
});

/** @experimental */
export type PolicySummaryResponse = z.infer<typeof PolicySummaryResponseSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';
import { ScreenTabSummarySchema } from './screenTabSummary';

/** @experimental */
export const ScreenTabPageSchema = apiObject({
  isLast: z.boolean().optional(),
  maxResults: z.number().optional(),
  startAt: z.number().optional(),
  total: z.number().optional(),
  values: z.array(ScreenTabSummarySchema).optional(),
});

/** @experimental */
export type ScreenTabPage = z.infer<typeof ScreenTabPageSchema>;

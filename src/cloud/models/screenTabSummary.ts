import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ScreenTabSummarySchema = apiObject({
  screenId: z.number().optional(),
  tabId: z.number().optional(),
  tabName: z.string().optional(),
});

/** @experimental */
export type ScreenTabSummary = z.infer<typeof ScreenTabSummarySchema>;

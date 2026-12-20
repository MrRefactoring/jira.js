import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusBulkUpdateSchema = apiObject({
  errors: z.array(z.unknown()).optional(),
  configErrors: z.array(z.unknown()).optional(),
  changed: z.boolean().optional(),
  devSummaryStale: z.boolean().optional(),
  changedIssues: z.array(z.number()).optional(),
});

/** @experimental */
export type DevelopmentStatusBulkUpdate = z.infer<typeof DevelopmentStatusBulkUpdateSchema>;

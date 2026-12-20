import { z } from 'zod';

/** @experimental */
export const RefreshIssueDevelopmentSummariesSchema = z.object({
  issueId: z.array(z.string()),
});

/** @experimental */
export type RefreshIssueDevelopmentSummaries = z.input<typeof RefreshIssueDevelopmentSummariesSchema>;

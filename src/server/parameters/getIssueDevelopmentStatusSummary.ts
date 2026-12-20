import { z } from 'zod';

/** @experimental */
export const GetIssueDevelopmentStatusSummarySchema = z.object({
  /** The numeric issue ID as a string, for example "10001". Issue keys are not accepted. */
  issueId: z.string(),
});

/** @experimental */
export type GetIssueDevelopmentStatusSummary = z.input<typeof GetIssueDevelopmentStatusSummarySchema>;

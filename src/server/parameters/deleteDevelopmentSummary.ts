import { z } from 'zod';

/** @experimental */
export const DeleteDevelopmentSummarySchema = z.object({
  /** The numeric issue ID as a string, for example "10001". Issue keys are not accepted. */
  issueId: z.string(),
  providerKey: z.string(),
});

/** @experimental */
export type DeleteDevelopmentSummary = z.input<typeof DeleteDevelopmentSummarySchema>;

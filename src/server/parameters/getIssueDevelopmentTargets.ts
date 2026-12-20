import { z } from 'zod';

/** @experimental */
export const GetIssueDevelopmentTargetsSchema = z.object({
  cta: z.string(),
  /** The numeric issue ID as a string, for example "10001". Issue keys are not accepted. */
  issueId: z.string(),
});

/** @experimental */
export type GetIssueDevelopmentTargets = z.input<typeof GetIssueDevelopmentTargetsSchema>;

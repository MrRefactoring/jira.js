import { z } from 'zod';

/** @experimental */
export const GetIssuePropertyKeysSchema = z.object({
  /** Issue id or key */
  issueIdOrKey: z.string(),
});

/** @experimental */
export type GetIssuePropertyKeys = z.input<typeof GetIssuePropertyKeysSchema>;

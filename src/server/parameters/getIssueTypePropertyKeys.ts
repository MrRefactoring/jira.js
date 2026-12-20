import { z } from 'zod';

/** @experimental */
export const GetIssueTypePropertyKeysSchema = z.object({
  /** The issue type from which the keys will be returned. */
  issueTypeId: z.string(),
});

/** @experimental */
export type GetIssueTypePropertyKeys = z.input<typeof GetIssueTypePropertyKeysSchema>;

import { z } from 'zod';

/** @experimental */
export const GetStaleIssueIdsSchema = z.object({
  versionId: z.string(),
  maxResults: z.number().optional(),
});

/** @experimental */
export type GetStaleIssueIds = z.input<typeof GetStaleIssueIdsSchema>;

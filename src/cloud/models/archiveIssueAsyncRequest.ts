import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ArchiveIssueAsyncRequestSchema = apiObject({
  jql: z.string().optional(),
});

/** @experimental */
export type ArchiveIssueAsyncRequest = z.infer<typeof ArchiveIssueAsyncRequestSchema>;

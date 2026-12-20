import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * List of Issue Ids Or Keys that are to be archived or unarchived
 *
 * @experimental
 */
export const IssueArchivalSyncRequestSchema = apiObject({
  issueIdsOrKeys: z.array(z.string()).optional(),
});

/** @experimental */
export type IssueArchivalSyncRequest = z.infer<typeof IssueArchivalSyncRequestSchema>;

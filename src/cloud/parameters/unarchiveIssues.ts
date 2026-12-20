import { z } from 'zod';
import { IssueArchivalSyncRequestSchema } from '../models';

/** @experimental */
export const UnarchiveIssuesSchema = z.object(IssueArchivalSyncRequestSchema.shape);

/** @experimental */
export type UnarchiveIssues = z.input<typeof UnarchiveIssuesSchema>;

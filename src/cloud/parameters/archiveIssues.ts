import { z } from 'zod';
import { IssueArchivalSyncRequestSchema } from '../models';

/** @experimental */
export const ArchiveIssuesSchema = z.object(IssueArchivalSyncRequestSchema.shape);

/** @experimental */
export type ArchiveIssues = z.input<typeof ArchiveIssuesSchema>;

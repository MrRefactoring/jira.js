import { z } from 'zod';
import { ArchivedIssuesFilterRequestSchema } from '../models';

/** @experimental */
export const ExportArchivedIssuesSchema = z.object(ArchivedIssuesFilterRequestSchema.shape);

/** @experimental */
export type ExportArchivedIssues = z.input<typeof ExportArchivedIssuesSchema>;

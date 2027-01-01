import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { ArchiveIssueAsyncRequestSchema } from '../models';

/** @experimental */
export const ArchiveIssuesByJqlSchema = z.object({
  ...ArchiveIssueAsyncRequestSchema.shape,
  jql: JqlInputSchema.optional(),
});

/** @experimental */
export type ArchiveIssuesByJql = z.input<typeof ArchiveIssuesByJqlSchema>;

import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { SearchAndReconcileRequestSchema } from '../models';

export const SearchIssuesPostSchema = z.object({
  ...SearchAndReconcileRequestSchema.shape,
  jql: JqlInputSchema.optional(),
});

export type SearchIssuesPost = z.input<typeof SearchIssuesPostSchema>;

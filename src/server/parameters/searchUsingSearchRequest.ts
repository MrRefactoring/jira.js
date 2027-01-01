import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { SearchRequestSchema } from '../models';

export const SearchUsingSearchRequestSchema = z.object({
  ...SearchRequestSchema.shape,
  jql: JqlInputSchema.optional(),
});

export type SearchUsingSearchRequest = z.input<typeof SearchUsingSearchRequestSchema>;

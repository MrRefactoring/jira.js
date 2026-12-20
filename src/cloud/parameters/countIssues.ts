import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { JQLCountRequestSchema } from '../models';

export const CountIssuesSchema = z.object({ ...JQLCountRequestSchema.shape, jql: JqlInputSchema.optional() });

export type CountIssues = z.input<typeof CountIssuesSchema>;

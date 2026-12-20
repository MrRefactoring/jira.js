import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { IssuesAndJQLQueriesSchema } from '../models';

export const MatchIssuesSchema = z.object({ ...IssuesAndJQLQueriesSchema.shape, jqls: z.array(JqlInputSchema) });

export type MatchIssues = z.input<typeof MatchIssuesSchema>;

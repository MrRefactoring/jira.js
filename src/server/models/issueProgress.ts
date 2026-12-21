import { z } from 'zod';
import { apiObject } from '#/core';

export const IssueProgressSchema = apiObject({
  progress: z.number().optional(),
  total: z.number().optional(),
  percent: z.number().optional(),
});

export type IssueProgress = z.infer<typeof IssueProgressSchema>;

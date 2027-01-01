import { z } from 'zod';
import { IssuesUpdateSchema } from '../models';

export const CreateIssuesSchema = z.object(IssuesUpdateSchema.shape).extend({
  notifyUsers: z.boolean().optional(),
});

export type CreateIssues = z.input<typeof CreateIssuesSchema>;

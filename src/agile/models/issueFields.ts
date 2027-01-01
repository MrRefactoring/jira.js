import { z } from 'zod';
import { apiObject } from '#/core';
import { UserSchema } from './user';

export const IssueFieldsSchema = apiObject({
  softArchived: apiObject({
    isArchived: z.boolean().optional(),
    archivedBy: UserSchema.optional(),
  }).optional(),
}).catchall(z.any());

export type IssueFields = z.infer<typeof IssueFieldsSchema>;

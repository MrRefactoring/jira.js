import { z } from 'zod';
import { apiObject } from '#/core';

export const IssueUserReferenceSchema = apiObject({
  key: z.string().optional(),
  name: z.string().optional(),
});

export type IssueUserReference = z.infer<typeof IssueUserReferenceSchema>;

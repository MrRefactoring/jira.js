import { z } from 'zod';
import { apiObject } from '#/core';

export const IssueFieldReferenceSchema = apiObject({
  id: z.string().optional(),
  name: z.string().optional(),
});

export type IssueFieldReference = z.infer<typeof IssueFieldReferenceSchema>;

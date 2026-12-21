import { z } from 'zod';
import { apiObject } from '#/core';

export const IssueKeyReferenceSchema = apiObject({
  id: z.string().optional(),
  key: z.string().optional(),
});

export type IssueKeyReference = z.infer<typeof IssueKeyReferenceSchema>;

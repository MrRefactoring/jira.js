import { z } from 'zod';
import { apiObject } from '#/core';

export const IssueVersionSchema = apiObject({
  id: z.string().optional(),
  name: z.string().optional(),
  self: z.string().optional(),
  description: z.string().optional(),
  archived: z.boolean().optional(),
  released: z.boolean().optional(),
  releaseDate: z.string().optional(),
  startDate: z.string().optional(),
});

export type IssueVersion = z.infer<typeof IssueVersionSchema>;

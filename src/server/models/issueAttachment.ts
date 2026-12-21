import { z } from 'zod';
import { apiObject } from '#/core';
import { UserJsonSchema } from './userJson';

export const IssueAttachmentSchema = apiObject({
  id: z.string().optional(),
  self: z.string().optional(),
  author: UserJsonSchema.optional(),
  created: z.string().optional(),
  filename: z.string().optional(),
  mimeType: z.string().optional(),
  size: z.number().optional(),
  content: z.string().optional(),
  thumbnail: z.string().optional(),
});

export type IssueAttachment = z.infer<typeof IssueAttachmentSchema>;

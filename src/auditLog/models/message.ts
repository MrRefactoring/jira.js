import { z } from 'zod';
import { apiObject } from '#/core';

export const MessageSchema = apiObject({
  content: z.string(),
  format: z.string(),
});

export type Message = z.infer<typeof MessageSchema>;

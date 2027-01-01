import { z } from 'zod';
import { apiObject } from '#/core';
import { ApiLinksSchema } from './apiLinks';

export const EventObjectSchema = apiObject({
  id: z.string(),
  type: z.string(),
  attributes: z.record(z.string(), z.string()).optional(),
  links: ApiLinksSchema.optional(),
});

export type EventObject = z.infer<typeof EventObjectSchema>;

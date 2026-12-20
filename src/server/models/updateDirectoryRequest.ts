import { z } from 'zod';
import { apiObject } from '#/core';

export const UpdateDirectoryRequestSchema = apiObject({
  active: z.boolean().optional(),
  allowedOperations: z.array(z.string()).optional(),
  attributes: z.record(z.string(), z.string()).optional(),
  description: z.string().optional(),
  name: z.string().optional(),
});

export type UpdateDirectoryRequest = z.infer<typeof UpdateDirectoryRequestSchema>;

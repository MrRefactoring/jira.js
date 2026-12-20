import { z } from 'zod';
import { apiObject } from '#/core';

export const AddDirectoryRequestSchema = apiObject({
  active: z.boolean().optional(),
  allowedOperations: z.array(z.string()).optional(),
  attributes: z.record(z.string(), z.string()).optional(),
  description: z.string().optional(),
  implementationClass: z.string().optional(),
  name: z.string().optional(),
  type: z.string().optional(),
});

export type AddDirectoryRequest = z.infer<typeof AddDirectoryRequestSchema>;

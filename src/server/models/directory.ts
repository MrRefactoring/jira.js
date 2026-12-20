import { z } from 'zod';
import { apiObject } from '#/core';

export const DirectorySchema = apiObject({
  active: z.boolean().optional(),
  allowedOperations: z.array(z.string()).optional(),
  canMoveDown: z.boolean().optional(),
  canMoveUp: z.boolean().optional(),
  description: z.string().optional(),
  id: z.number().optional(),
  implementationClass: z.string().optional(),
  name: z.string().optional(),
  synchronisable: z.boolean().optional(),
  type: z.string().optional(),
});

export type Directory = z.infer<typeof DirectorySchema>;

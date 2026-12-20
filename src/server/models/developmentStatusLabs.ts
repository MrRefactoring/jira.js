import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusLabsSchema = apiObject({
  id: z.number().optional(),
  allowed: z.boolean().optional(),
  optedIn: z.boolean().optional(),
  optedInByAdmin: z.boolean().optional(),
  dismissed: z.boolean().optional(),
});

/** @experimental */
export type DevelopmentStatusLabs = z.infer<typeof DevelopmentStatusLabsSchema>;

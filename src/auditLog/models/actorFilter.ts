import { z } from 'zod';
import { apiObject } from '#/core';

export const ActorFilterSchema = apiObject({
  /** Atlassian account or application actor identifier. */
  id: z.string().optional(),
  /** Human-readable actor name. */
  name: z.string().optional(),
  /** Actor email address. */
  email: z.string().optional(),
});

export type ActorFilter = z.infer<typeof ActorFilterSchema>;

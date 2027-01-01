import { z } from 'zod';
import { apiObject } from '#/core';

export const TotalMetaSchema = apiObject({
  /** Number of entries in `data`. */
  total: z.number(),
});

export type TotalMeta = z.infer<typeof TotalMetaSchema>;

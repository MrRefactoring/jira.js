import { z } from 'zod';
import { apiObject } from '#/core';

export const LimitDimensionSchema = apiObject({
  /** Dimension key, for example accountId. */
  key: z.string(),
  /** Dimension value type. */
  type: z.string(),
});

export type LimitDimension = z.infer<typeof LimitDimensionSchema>;

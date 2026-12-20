import { z } from 'zod';
import { apiObject } from '#/core';
import { LimitDimensionSchema } from './limitDimension';

export const LimitsInfoSchema = apiObject({
  /** Whether this meter supports setting usage limits through the public API. */
  supported: z.boolean(),
  /** Dimensions the limits can be keyed on; empty when supported is false. */
  dimensions: z.array(LimitDimensionSchema),
});

export type LimitsInfo = z.infer<typeof LimitsInfoSchema>;

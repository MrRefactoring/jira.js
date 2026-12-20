import { z } from 'zod';
import { apiObject } from '#/core';

/** Sets an absolute limit. Unknown fields are ignored. */
export const UbpSetLimitRequestSchema = apiObject({
  /** Absolute usage limit. Must be an integer greater than or equal to 25; strings and fractional values are invalid. */
  limit: z.number(),
});

export type UbpSetLimitRequest = z.infer<typeof UbpSetLimitRequestSchema>;

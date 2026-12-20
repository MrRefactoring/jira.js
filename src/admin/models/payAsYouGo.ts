import { z } from 'zod';
import { apiObject } from '#/core';

export const PayAsYouGoSchema = apiObject({
  /** Whether pay as you go is enabled for this meter (allowing usage beyond the included allowance). */
  enabled: z.boolean(),
  /**
   * Null when disabled or enabled without a cap. When enabled, a nonnegative pay-as-you-go cap; zero stops usage at the
   * total allowance.
   */
  limit: z.number().nullable(),
});

export type PayAsYouGo = z.infer<typeof PayAsYouGoSchema>;

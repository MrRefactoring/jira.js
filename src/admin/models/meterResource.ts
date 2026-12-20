import { z } from 'zod';
import { apiObject } from '#/core';
import { LimitsInfoSchema } from './limitsInfo';
import { PayAsYouGoSchema } from './payAsYouGo';

export const MeterResourceSchema = apiObject({
  /** Meter identifier. */
  id: z.string(),
  /** Stable, non-localized meter key shared across organizations, such as rovo-credits. */
  key: z.string(),
  /** Meter display name. */
  name: z.string(),
  /** Usage unit. */
  unit: z.string(),
  limits: LimitsInfoSchema,
  /**
   * Start of the UTC day on which the next reset happens, as an ISO 8601 timestamp (always `T00:00:00Z`). The reset can
   * happen at any time during that UTC day. Null when unavailable.
   */
  resetDate: z.coerce.date().nullable(),
  payAsYouGo: PayAsYouGoSchema,
});

export type MeterResource = z.infer<typeof MeterResourceSchema>;

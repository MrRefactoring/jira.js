import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * List issues archived within a specified date range.
 *
 * @experimental
 */
export const DateRangeFilterRequestSchema = apiObject({
  /** List issues archived after a specified date, passed in the YYYY-MM-DD format. */
  dateAfter: z.string(),
  /** List issues archived before a specified date provided in the YYYY-MM-DD format. */
  dateBefore: z.string(),
});

/** @experimental */
export type DateRangeFilterRequest = z.infer<typeof DateRangeFilterRequestSchema>;

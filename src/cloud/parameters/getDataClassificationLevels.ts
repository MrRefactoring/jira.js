import { z } from 'zod';
import { openEnum } from '#/core';

/** @experimental */
export const GetDataClassificationLevelsSchema = z.object({
  /** Optional set of statuses to filter by. */
  status: z.array(openEnum(['PUBLISHED', 'ARCHIVED', 'DRAFT'])).optional(),
  /** Ordering of the results by a given field. If not provided, values will not be sorted. */
  orderBy: openEnum(['rank', '-rank', '+rank']).optional(),
});

/** @experimental */
export type GetDataClassificationLevels = z.input<typeof GetDataClassificationLevelsSchema>;

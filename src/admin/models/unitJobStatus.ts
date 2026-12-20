import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { UnitCreateResultSchema } from './unitCreateResult';
import { UnitJobErrorSchema } from './unitJobError';

export const UnitJobStatusSchema = apiObject({
  /** The status of the asynchronous unit creation request. */
  status: openEnum(['SUCCESS', 'PENDING', 'FAILED']),
  /** The type of async job. */
  jobType: openEnum(['UNIT_CREATE']),
  result: UnitCreateResultSchema.nullish(),
  error: UnitJobErrorSchema.nullish(),
});

export type UnitJobStatus = z.infer<typeof UnitJobStatusSchema>;

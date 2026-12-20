import { z } from 'zod';
import { apiObject } from '#/core';

/** The error payload when the job fails, or null otherwise. */
export const UnitJobErrorSchema = apiObject({
  /** HTTP status code for the job failure. */
  status: z.string(),
  /** Error code for the failed job. */
  code: z.string(),
  /** Short description of the error. */
  title: z.string(),
  /** Detailed description of the error. */
  detail: z.string(),
});

export type UnitJobError = z.infer<typeof UnitJobErrorSchema>;

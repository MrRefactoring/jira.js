import { z } from 'zod';
import { apiObject } from '#/core';
import { UnitJobStatusSchema } from './unitJobStatus';
import { LinkSelfModelSchema } from './linkSelfModel';

export const JobStatusSchema = apiObject({
  /** Job status entries for the requested async unit job. */
  data: z.array(UnitJobStatusSchema),
  links: LinkSelfModelSchema,
});

export type JobStatus = z.infer<typeof JobStatusSchema>;

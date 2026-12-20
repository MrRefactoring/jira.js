import { z } from 'zod';
import { apiObject } from '#/core';

export const CreateUnitResponseSchema = apiObject({
  data: apiObject({
    /** Unique identifier of the asynchronous unit creation job. */
    jobId: z.string(),
  }),
  links: apiObject({
    /** URL to fetch the job status. */
    status: z.string(),
  }),
});

export type CreateUnitResponse = z.infer<typeof CreateUnitResponseSchema>;

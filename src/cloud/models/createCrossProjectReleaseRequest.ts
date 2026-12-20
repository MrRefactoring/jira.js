import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const CreateCrossProjectReleaseRequestSchema = apiObject({
  /** The cross-project release name. */
  name: z.string(),
  /** The IDs of the releases to include in the cross-project release. */
  releaseIds: z.array(z.number()).optional(),
});

/** @experimental */
export type CreateCrossProjectReleaseRequest = z.infer<typeof CreateCrossProjectReleaseRequestSchema>;

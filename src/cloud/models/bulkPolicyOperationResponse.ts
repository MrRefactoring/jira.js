import { z } from 'zod';
import { apiObject } from '#/core';
import { ProjectResultSchema } from './projectResult';

/** @experimental */
export const BulkPolicyOperationResponseSchema = apiObject({
  failed: z.array(ProjectResultSchema).optional(),
  successful: z.array(ProjectResultSchema).optional(),
});

/** @experimental */
export type BulkPolicyOperationResponse = z.infer<typeof BulkPolicyOperationResponseSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const BulkProjectPolicyRequestSchema = apiObject({
  projectIds: z.array(z.number()).optional(),
});

/** @experimental */
export type BulkProjectPolicyRequest = z.infer<typeof BulkProjectPolicyRequestSchema>;

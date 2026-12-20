import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ValidatePolicyRequestSchema = apiObject({
  policyIds: z.array(z.string()).optional(),
});

/** @experimental */
export type ValidatePolicyRequest = z.infer<typeof ValidatePolicyRequestSchema>;

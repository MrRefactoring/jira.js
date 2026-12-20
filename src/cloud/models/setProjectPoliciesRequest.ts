import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const SetProjectPoliciesRequestSchema = apiObject({
  policyIds: z.array(z.string()).optional(),
});

/** @experimental */
export type SetProjectPoliciesRequest = z.infer<typeof SetProjectPoliciesRequestSchema>;

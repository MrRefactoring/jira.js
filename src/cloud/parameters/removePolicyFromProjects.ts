import { z } from 'zod';
import { BulkProjectPolicyRequestSchema } from '../models';

/** @experimental */
export const RemovePolicyFromProjectsSchema = z.object(BulkProjectPolicyRequestSchema.shape).extend({
  /** The policy ID to remove */
  policyId: z.string(),
});

/** @experimental */
export type RemovePolicyFromProjects = z.input<typeof RemovePolicyFromProjectsSchema>;

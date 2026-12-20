import { z } from 'zod';
import { BulkProjectPolicyRequestSchema } from '../models';

/** @experimental */
export const AddPolicyToProjectsSchema = z.object(BulkProjectPolicyRequestSchema.shape).extend({
  /** The policy ID to add */
  policyId: z.string(),
});

/** @experimental */
export type AddPolicyToProjects = z.input<typeof AddPolicyToProjectsSchema>;

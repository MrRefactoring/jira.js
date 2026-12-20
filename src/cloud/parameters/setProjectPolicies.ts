import { z } from 'zod';
import { SetProjectPoliciesRequestSchema } from '../models';

/** @experimental */
export const SetProjectPoliciesSchema = z.object(SetProjectPoliciesRequestSchema.shape).extend({
  /** Project ID or project key */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type SetProjectPolicies = z.input<typeof SetProjectPoliciesSchema>;

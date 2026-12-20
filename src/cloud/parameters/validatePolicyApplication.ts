import { z } from 'zod';
import { ValidatePolicyRequestSchema } from '../models';

/** @experimental */
export const ValidatePolicyApplicationSchema = z.object(ValidatePolicyRequestSchema.shape).extend({
  /** Project ID or project key */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type ValidatePolicyApplication = z.input<typeof ValidatePolicyApplicationSchema>;

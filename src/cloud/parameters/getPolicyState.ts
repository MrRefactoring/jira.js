import { z } from 'zod';

/** @experimental */
export const GetPolicyStateSchema = z.object({
  /** Project ID or project key */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type GetPolicyState = z.input<typeof GetPolicyStateSchema>;

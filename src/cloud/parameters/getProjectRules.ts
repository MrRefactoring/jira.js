import { z } from 'zod';

/** @experimental */
export const GetProjectRulesSchema = z.object({
  /** Project ID or project key */
  projectIdOrKey: z.string(),
  /** The set of rule type IDs to query */
  ruleTypeIds: z.array(z.string()).optional(),
});

/** @experimental */
export type GetProjectRules = z.input<typeof GetProjectRulesSchema>;

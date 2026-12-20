import { z } from 'zod';

/** @experimental */
export const GetIssuePropertySchema = z.object({
  /** The key of the property to return */
  propertyKey: z.string(),
  /** Issue id or key */
  issueIdOrKey: z.string(),
});

/** @experimental */
export type GetIssueProperty = z.input<typeof GetIssuePropertySchema>;

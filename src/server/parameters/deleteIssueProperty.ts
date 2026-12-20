import { z } from 'zod';

/** @experimental */
export const DeleteIssuePropertySchema = z.object({
  /** The key of the property to remove */
  propertyKey: z.string(),
  /** Issue id or key */
  issueIdOrKey: z.string(),
});

/** @experimental */
export type DeleteIssueProperty = z.input<typeof DeleteIssuePropertySchema>;

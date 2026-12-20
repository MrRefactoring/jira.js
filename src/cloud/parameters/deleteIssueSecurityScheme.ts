import { z } from 'zod';

/** @experimental */
export const DeleteIssueSecuritySchemeSchema = z.object({
  /** The ID of the issue security scheme. */
  schemeId: z.string(),
});

/** @experimental */
export type DeleteIssueSecurityScheme = z.input<typeof DeleteIssueSecuritySchemeSchema>;

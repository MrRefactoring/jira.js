import { z } from 'zod';
import { apiObject } from '#/core';

export const AddIssueTypesToContextSchema = apiObject({
  /**
   * Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to
   * false.
   */
  isAnyIssueType: z.boolean().optional(),
  /** The issue type IDs to add. Optional when isAnyIssueType is true. */
  issueTypeIds: z.array(z.string().nullable()).nullish(),
});

export type AddIssueTypesToContext = z.infer<typeof AddIssueTypesToContextSchema>;

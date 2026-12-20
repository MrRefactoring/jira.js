import { z } from 'zod';

/** @experimental */
export const GetIssueAdfLimitReportSchema = z.object({
  /**
   * Return issue keys instead of issue ids in the response.
   *
   * Usage: Add `?isReturningKeys=true` to the end of the path to request issue keys.
   */
  isReturningKeys: z.boolean().optional(),
  /**
   * Restrict the report to the given ADF field types. Defaults to every ADF field type.
   *
   * For sites with a high issue volume, consider requesting field types individually to avoid timeouts.
   *
   * Usage: Add `?fieldType=comment_adf&fieldType=worklog_adf` to the end of the path to report on comments and worklogs
   * only.
   */
  fieldType: z.array(z.string()).optional(),
});

/** @experimental */
export type GetIssueAdfLimitReport = z.input<typeof GetIssueAdfLimitReportSchema>;

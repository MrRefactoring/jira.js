import { z } from 'zod';

/** @experimental */
export const GetCommentAttachmentsSchema = z.object({
  /** The ID or key of the customer request that contains the comment. */
  issueIdOrKey: z.string(),
  /** The ID of the comment. */
  commentId: z.number(),
  /**
   * The starting index of the returned comments. Base index: 0. See the
   * [Pagination](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#pagination) section for more
   * details.
   */
  start: z.number().optional(),
  /**
   * The maximum number of comments to return per page. Default: 50. See the
   * [Pagination](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#pagination) section for more
   * details.
   */
  limit: z.number().optional(),
});

/** @experimental */
export type GetCommentAttachments = z.input<typeof GetCommentAttachmentsSchema>;

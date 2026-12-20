import { z } from 'zod';

/** @experimental */
export const GetCommentPropertyKeysSchema = z.object({
  /** The comment from which keys will be returned. */
  commentId: z.string(),
});

/** @experimental */
export type GetCommentPropertyKeys = z.input<typeof GetCommentPropertyKeysSchema>;

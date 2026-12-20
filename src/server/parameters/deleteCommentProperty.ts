import { z } from 'zod';

/** @experimental */
export const DeleteCommentPropertySchema = z.object({
  /** The key of the property to remove. */
  propertyKey: z.string(),
  /** The comment from which the property will be removed. */
  commentId: z.string(),
});

/** @experimental */
export type DeleteCommentProperty = z.input<typeof DeleteCommentPropertySchema>;

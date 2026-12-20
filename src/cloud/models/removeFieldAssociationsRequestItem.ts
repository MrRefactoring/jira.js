import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Request item for removing field associations.
 *
 * @experimental
 */
export const RemoveFieldAssociationsRequestItemSchema = apiObject({
  /** Set of scheme IDs from which to remove field associations */
  schemeIds: z.array(z.number()),
});

/** @experimental */
export type RemoveFieldAssociationsRequestItem = z.infer<typeof RemoveFieldAssociationsRequestItemSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Response object after successfully deleting a field association scheme.
 *
 * @experimental
 */
export const DeleteFieldAssociationSchemeResponseSchema = apiObject({
  deleted: z.boolean().optional(),
  id: z.string().optional(),
});

/** @experimental */
export type DeleteFieldAssociationSchemeResponse = z.infer<typeof DeleteFieldAssociationSchemeResponseSchema>;

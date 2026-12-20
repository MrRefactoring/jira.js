import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * List of project associations.
 *
 * @experimental
 */
export const FieldProjectAssociationSchema = apiObject({
  projectId: z.string().optional(),
});

/** @experimental */
export type FieldProjectAssociation = z.infer<typeof FieldProjectAssociationSchema>;

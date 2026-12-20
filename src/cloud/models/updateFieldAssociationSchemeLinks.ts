import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const UpdateFieldAssociationSchemeLinksSchema = apiObject({
  associations: z.string().optional(),
  projects: z.string().optional(),
});

/** @experimental */
export type UpdateFieldAssociationSchemeLinks = z.infer<typeof UpdateFieldAssociationSchemeLinksSchema>;

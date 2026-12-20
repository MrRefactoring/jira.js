import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const CreateFieldAssociationSchemeLinksSchema = apiObject({
  associations: z.string().optional(),
  projects: z.string().optional(),
});

/** @experimental */
export type CreateFieldAssociationSchemeLinks = z.infer<typeof CreateFieldAssociationSchemeLinksSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const FieldAssociationSchemeLinksSchema = apiObject({
  associations: z.string().optional(),
  projects: z.string().optional(),
});

/** @experimental */
export type FieldAssociationSchemeLinks = z.infer<typeof FieldAssociationSchemeLinksSchema>;

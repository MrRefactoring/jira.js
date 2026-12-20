import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const FieldAssociationSchemeLinksBeanSchema = apiObject({
  associations: z.string().optional(),
  projects: z.string().optional(),
});

/** @experimental */
export type FieldAssociationSchemeLinksBean = z.infer<typeof FieldAssociationSchemeLinksBeanSchema>;

import { z } from 'zod';

/** @experimental */
export const GetFieldAssociationSchemeSchema = z.object({
  /** The scheme id to fetch */
  id: z.number(),
});

/** @experimental */
export type GetFieldAssociationScheme = z.input<typeof GetFieldAssociationSchemeSchema>;

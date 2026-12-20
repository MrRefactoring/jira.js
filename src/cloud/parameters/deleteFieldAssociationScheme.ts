import { z } from 'zod';

/** @experimental */
export const DeleteFieldAssociationSchemeSchema = z.object({
  /** The ID of the field association scheme to delete. */
  id: z.number(),
});

/** @experimental */
export type DeleteFieldAssociationScheme = z.input<typeof DeleteFieldAssociationSchemeSchema>;

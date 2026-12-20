import { z } from 'zod';
import { CreateFieldAssociationSchemeRequestSchema } from '../models';

/** @experimental */
export const CloneFieldAssociationSchemeSchema = z.object(CreateFieldAssociationSchemeRequestSchema.shape).extend({
  /** The ID of the source field association scheme to clone from */
  id: z.number(),
});

/** @experimental */
export type CloneFieldAssociationScheme = z.input<typeof CloneFieldAssociationSchemeSchema>;

import { z } from 'zod';
import { UpdateFieldAssociationSchemeRequestSchema } from '../models';

/** @experimental */
export const UpdateFieldAssociationSchemeSchema = z.object(UpdateFieldAssociationSchemeRequestSchema.shape).extend({
  id: z.number(),
});

/** @experimental */
export type UpdateFieldAssociationScheme = z.input<typeof UpdateFieldAssociationSchemeSchema>;

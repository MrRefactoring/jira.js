import { z } from 'zod';
import { CreateFieldAssociationSchemeRequestSchema } from '../models';

/** @experimental */
export const CreateFieldAssociationSchemeSchema = z.object(CreateFieldAssociationSchemeRequestSchema.shape);

/** @experimental */
export type CreateFieldAssociationScheme = z.input<typeof CreateFieldAssociationSchemeSchema>;

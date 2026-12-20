import { z } from 'zod';
import { CreatePrioritySchemeDetailsSchema } from '../models';

export const CreatePrioritySchemeSchema = z.object(CreatePrioritySchemeDetailsSchema.shape);

export type CreatePriorityScheme = z.input<typeof CreatePrioritySchemeSchema>;

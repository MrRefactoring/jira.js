import { z } from 'zod';
import { PrioritySchemeUpdateSchema } from '../models';

/** @experimental */
export const CreatePrioritySchemeSchema = z.object(PrioritySchemeUpdateSchema.shape);

/** @experimental */
export type CreatePriorityScheme = z.input<typeof CreatePrioritySchemeSchema>;

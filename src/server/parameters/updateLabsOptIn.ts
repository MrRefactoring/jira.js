import { z } from 'zod';
import { DevelopmentStatusLabsSchema } from '../models';

/** @experimental */
export const UpdateLabsOptInSchema = z.object(DevelopmentStatusLabsSchema.shape);

/** @experimental */
export type UpdateLabsOptIn = z.input<typeof UpdateLabsOptInSchema>;

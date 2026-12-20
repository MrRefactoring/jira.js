import { z } from 'zod';
import { CreateResolutionDetailsSchema } from '../models';

/** @experimental */
export const CreateResolutionSchema = z.object(CreateResolutionDetailsSchema.shape);

/** @experimental */
export type CreateResolution = z.input<typeof CreateResolutionSchema>;

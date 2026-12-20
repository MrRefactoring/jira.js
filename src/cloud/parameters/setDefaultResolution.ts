import { z } from 'zod';
import { SetDefaultResolutionRequestSchema } from '../models';

/** @experimental */
export const SetDefaultResolutionSchema = z.object(SetDefaultResolutionRequestSchema.shape);

/** @experimental */
export type SetDefaultResolution = z.input<typeof SetDefaultResolutionSchema>;

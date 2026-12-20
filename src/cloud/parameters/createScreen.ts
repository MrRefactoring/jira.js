import { z } from 'zod';
import { ScreenDetailsSchema } from '../models';

/** @experimental */
export const CreateScreenSchema = z.object(ScreenDetailsSchema.shape);

/** @experimental */
export type CreateScreen = z.input<typeof CreateScreenSchema>;

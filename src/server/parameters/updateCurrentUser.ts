import { z } from 'zod';
import { UserWriteSchema } from '../models';

/** @experimental */
export const UpdateCurrentUserSchema = z.object(UserWriteSchema.shape);

/** @experimental */
export type UpdateCurrentUser = z.input<typeof UpdateCurrentUserSchema>;

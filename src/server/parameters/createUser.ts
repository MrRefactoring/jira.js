import { z } from 'zod';
import { UserWriteSchema } from '../models';

/** @experimental */
export const CreateUserSchema = z.object(UserWriteSchema.shape);

/** @experimental */
export type CreateUser = z.input<typeof CreateUserSchema>;

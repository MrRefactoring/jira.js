import { z } from 'zod';
import { PasswordSchema } from '../models';

/** @experimental */
export const ChangeMyPasswordSchema = z.object(PasswordSchema.shape);

/** @experimental */
export type ChangeMyPassword = z.input<typeof ChangeMyPasswordSchema>;

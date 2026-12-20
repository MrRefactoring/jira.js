import { z } from 'zod';
import { PasswordSchema } from '../models';

/** @experimental */
export const ChangeUserPasswordSchema = z.object(PasswordSchema.shape).extend({
  /** User key */
  key: z.string().optional(),
  /** The username */
  username: z.string().optional(),
});

/** @experimental */
export type ChangeUserPassword = z.input<typeof ChangeUserPasswordSchema>;

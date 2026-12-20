import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const PasswordSchema = apiObject({
  currentPassword: z.string().optional(),
  password: z.string().optional(),
});

/** @experimental */
export type Password = z.infer<typeof PasswordSchema>;

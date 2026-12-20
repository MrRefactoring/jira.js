import { z } from 'zod';

/** @experimental */
export const RemoveUserSchema = z.object({
  /** User key */
  key: z.string().optional(),
  /** The username */
  username: z.string().optional(),
});

/** @experimental */
export type RemoveUser = z.input<typeof RemoveUserSchema>;

import { z } from 'zod';

/** @experimental */
export const AddUserToApplicationSchema = z.object({
  /** Application key */
  applicationKey: z.string().optional(),
  /** Username */
  username: z.string().optional(),
});

/** @experimental */
export type AddUserToApplication = z.input<typeof AddUserToApplicationSchema>;

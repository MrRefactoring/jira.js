import { z } from 'zod';

/** @experimental */
export const RemoveUserFromApplicationSchema = z.object({
  /** Application key */
  applicationKey: z.string().optional(),
  /** Username */
  username: z.string().optional(),
});

/** @experimental */
export type RemoveUserFromApplication = z.input<typeof RemoveUserFromApplicationSchema>;

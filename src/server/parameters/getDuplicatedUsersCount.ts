import { z } from 'zod';

/** @experimental */
export const GetDuplicatedUsersCountSchema = z.object({
  /** If set to true forces cache flush, user must be sysadmin for this parameter to have an effect. */
  flush: z.boolean().optional(),
});

/** @experimental */
export type GetDuplicatedUsersCount = z.input<typeof GetDuplicatedUsersCountSchema>;

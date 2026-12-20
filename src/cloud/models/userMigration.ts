import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const UserMigrationSchema = apiObject({
  accountId: z.string().optional(),
  key: z.string().optional(),
  username: z.string().optional(),
});

/** @experimental */
export type UserMigration = z.infer<typeof UserMigrationSchema>;

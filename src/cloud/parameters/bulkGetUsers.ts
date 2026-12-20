import { z } from 'zod';

/** @experimental */
export const BulkGetUsersSchema = z.object({
  /** The index of the first item to return in a page of results (page offset). */
  startAt: z.number().optional(),
  /** The maximum number of items to return per page. */
  maxResults: z.number().optional(),
  /**
   * The account ID of a user. To specify multiple users, pass multiple `accountId` parameters. For example,
   * `accountId=5b10a2844c20165700ede21g&accountId=5b10ac8d82e05b22cc7d4ef5`.
   */
  accountId: z.array(z.string().max(128, 'accountId must be at most 128 characters')),
});

/** @experimental */
export type BulkGetUsers = z.input<typeof BulkGetUsersSchema>;

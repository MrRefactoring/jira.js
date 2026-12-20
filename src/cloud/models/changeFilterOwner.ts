import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The account ID of the new owner.
 *
 * @experimental
 */
export const ChangeFilterOwnerSchema = apiObject({
  /** The account ID of the new owner. */
  accountId: z.string(),
});

/** @experimental */
export type ChangeFilterOwner = z.infer<typeof ChangeFilterOwnerSchema>;

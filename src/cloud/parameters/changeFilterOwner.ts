import { z } from 'zod';
import { ChangeFilterOwnerSchema as ChangeFilterOwnerModelSchema } from '../models';

/** @experimental */
export const ChangeFilterOwnerSchema = z.object(ChangeFilterOwnerModelSchema.shape).extend({
  /** The ID of the filter to update. */
  id: z.number(),
});

/** @experimental */
export type ChangeFilterOwner = z.input<typeof ChangeFilterOwnerSchema>;

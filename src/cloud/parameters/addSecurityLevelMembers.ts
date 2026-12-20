import { z } from 'zod';
import { SecuritySchemeMembersRequestSchema } from '../models';

/** @experimental */
export const AddSecurityLevelMembersSchema = z.object(SecuritySchemeMembersRequestSchema.shape).extend({
  /** The ID of the issue security scheme. */
  schemeId: z.string(),
  /** The ID of the issue security level. */
  levelId: z.string(),
});

/** @experimental */
export type AddSecurityLevelMembers = z.input<typeof AddSecurityLevelMembersSchema>;

import { z } from 'zod';

/** @experimental */
export const RemoveMemberFromSecurityLevelSchema = z.object({
  /** The ID of the issue security scheme. */
  schemeId: z.string(),
  /** The ID of the issue security level. */
  levelId: z.string(),
  /** The ID of the issue security level member to be removed. */
  memberId: z.string(),
});

/** @experimental */
export type RemoveMemberFromSecurityLevel = z.input<typeof RemoveMemberFromSecurityLevelSchema>;

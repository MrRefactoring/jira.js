import { z } from 'zod';

/** @experimental */
export const RemoveSecurityLevelSchema = z.object({
  /** The ID of the issue security scheme. */
  schemeId: z.string(),
  /** The ID of the issue security level to remove. */
  levelId: z.string(),
  /** The ID of the issue security level that will replace the currently selected level. */
  replaceWith: z.string().optional(),
});

/** @experimental */
export type RemoveSecurityLevel = z.input<typeof RemoveSecurityLevelSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Details of scheme and new default level.
 *
 * @experimental
 */
export const DefaultLevelValueSchema = apiObject({
  /**
   * The ID of the issue security level to set as default for the specified scheme. Providing null will reset the
   * default level.
   */
  defaultLevelId: z.string(),
  /** The ID of the issue security scheme to set default level for. */
  issueSecuritySchemeId: z.string(),
});

/** @experimental */
export type DefaultLevelValue = z.infer<typeof DefaultLevelValueSchema>;

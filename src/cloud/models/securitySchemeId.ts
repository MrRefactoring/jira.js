import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The ID of the issue security scheme.
 *
 * @experimental
 */
export const SecuritySchemeIdSchema = apiObject({
  /** The ID of the issue security scheme. */
  id: z.string(),
});

/** @experimental */
export type SecuritySchemeId = z.infer<typeof SecuritySchemeIdSchema>;

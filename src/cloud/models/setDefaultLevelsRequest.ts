import { z } from 'zod';
import { apiObject } from '#/core';
import { DefaultLevelValueSchema } from './defaultLevelValue';

/**
 * Details of new default levels.
 *
 * @experimental
 */
export const SetDefaultLevelsRequestSchema = apiObject({
  /** List of objects with issue security scheme ID and new default level ID. */
  defaultValues: z.array(DefaultLevelValueSchema),
});

/** @experimental */
export type SetDefaultLevelsRequest = z.infer<typeof SetDefaultLevelsRequestSchema>;

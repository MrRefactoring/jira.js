import { z } from 'zod';
import { AddSecuritySchemeLevelsRequestSchema } from '../models';

/** @experimental */
export const AddSecurityLevelSchema = z.object(AddSecuritySchemeLevelsRequestSchema.shape).extend({
  /** The ID of the issue security scheme. */
  schemeId: z.string(),
});

/** @experimental */
export type AddSecurityLevel = z.input<typeof AddSecurityLevelSchema>;

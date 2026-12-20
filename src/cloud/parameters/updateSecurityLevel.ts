import { z } from 'zod';
import { UpdateIssueSecurityLevelDetailsSchema } from '../models';

/** @experimental */
export const UpdateSecurityLevelSchema = z.object(UpdateIssueSecurityLevelDetailsSchema.shape).extend({
  /** The ID of the issue security scheme level belongs to. */
  schemeId: z.string(),
  /** The ID of the issue security level to update. */
  levelId: z.string(),
});

/** @experimental */
export type UpdateSecurityLevel = z.input<typeof UpdateSecurityLevelSchema>;

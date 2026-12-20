import { z } from 'zod';
import { UpdateIssueSecuritySchemeRequestSchema } from '../models';

/** @experimental */
export const UpdateIssueSecuritySchemeSchema = z.object(UpdateIssueSecuritySchemeRequestSchema.shape).extend({
  /** The ID of the issue security scheme. */
  id: z.string(),
});

/** @experimental */
export type UpdateIssueSecurityScheme = z.input<typeof UpdateIssueSecuritySchemeSchema>;

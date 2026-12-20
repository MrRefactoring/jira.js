import { z } from 'zod';
import { IdSchema } from '../models';

/** @experimental */
export const AssignPrioritySchemeSchema = z.object(IdSchema.shape).extend({
  /** Key or id of the project */
  projectKeyOrId: z.string(),
});

/** @experimental */
export type AssignPriorityScheme = z.input<typeof AssignPrioritySchemeSchema>;

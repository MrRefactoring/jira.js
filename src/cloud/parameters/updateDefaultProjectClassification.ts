import { z } from 'zod';
import { UpdateDefaultProjectClassificationSchema as UpdateDefaultProjectClassificationModelSchema } from '../models';

/** @experimental */
export const UpdateDefaultProjectClassificationSchema = z
  .object(UpdateDefaultProjectClassificationModelSchema.shape)
  .extend({
    /** The project ID or project key (case-sensitive). */
    projectIdOrKey: z.string(),
  });

/** @experimental */
export type UpdateDefaultProjectClassification = z.input<typeof UpdateDefaultProjectClassificationSchema>;

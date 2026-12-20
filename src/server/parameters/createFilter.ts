import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { FilterSchema } from '../models';

export const CreateFilterSchema = z.object({ ...FilterSchema.shape, jql: JqlInputSchema.optional() }).extend({
  expand: z.union([z.string(), z.array(z.string())]).optional(),
});

export type CreateFilter = z.input<typeof CreateFilterSchema>;

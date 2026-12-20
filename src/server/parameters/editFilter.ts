import { JqlInputSchema } from '#/core';
import { z } from 'zod';
import { FilterSchema } from '../models';

export const EditFilterSchema = z.object({
  expand: z.union([z.string(), z.array(z.string())]).optional(),
  /** The filter id. */
  id: z.number(),
  body: FilterSchema.extend({ jql: JqlInputSchema.optional() }).optional(),
});

export type EditFilter = z.input<typeof EditFilterSchema>;

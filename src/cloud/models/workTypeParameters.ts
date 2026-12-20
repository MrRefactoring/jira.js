import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const WorkTypeParametersSchema = apiObject({
  description: z.string().optional(),
  isRequired: z.boolean(),
  rendererType: z.string().optional(),
  workTypeId: z.number(),
});

/** @experimental */
export type WorkTypeParameters = z.infer<typeof WorkTypeParametersSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const FieldAssociationParametersSchema = apiObject({
  description: z.string().optional(),
  isRequired: z.boolean(),
  rendererType: z.string().optional(),
});

/** @experimental */
export type FieldAssociationParameters = z.infer<typeof FieldAssociationParametersSchema>;

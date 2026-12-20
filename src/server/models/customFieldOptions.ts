import { z } from 'zod';
import { apiObject } from '#/core';
import { CustomFieldOptionSchema } from './customFieldOption';

/** @experimental */
export const CustomFieldOptionsSchema = apiObject({
  options: z.array(CustomFieldOptionSchema).optional(),
  total: z.number().optional(),
});

/** @experimental */
export type CustomFieldOptions = z.infer<typeof CustomFieldOptionsSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const SearchResultFieldParametersSchema = apiObject({
  description: z.string().optional(),
  isRequired: z.boolean().optional(),
  rendererType: z.string().optional(),
});

/** @experimental */
export type SearchResultFieldParameters = z.infer<typeof SearchResultFieldParametersSchema>;

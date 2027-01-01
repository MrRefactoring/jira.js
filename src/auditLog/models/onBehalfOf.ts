import { z } from 'zod';
import { apiObject } from '#/core';

export const OnBehalfOfSchema = apiObject({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string().nullish(),
});

export type OnBehalfOf = z.infer<typeof OnBehalfOfSchema>;

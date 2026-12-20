import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusSourceSchema = apiObject({
  id: z.string().optional(),
  name: z.string().optional(),
  baseUrl: z.string().optional(),
  type: z.string().optional(),
  typeName: z.string().optional(),
  singleInstance: z.boolean().optional(),
  applicationLinkId: z.string().optional(),
});

/** @experimental */
export type DevelopmentStatusSource = z.infer<typeof DevelopmentStatusSourceSchema>;

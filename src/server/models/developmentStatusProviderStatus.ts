import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusSourceSchema } from './developmentStatusSource';

/** @experimental */
export const DevelopmentStatusProviderStatusSchema = apiObject({
  source: DevelopmentStatusSourceSchema.optional(),
  authenticated: z.boolean().optional(),
  configured: z.boolean().optional(),
});

/** @experimental */
export type DevelopmentStatusProviderStatus = z.infer<typeof DevelopmentStatusProviderStatusSchema>;

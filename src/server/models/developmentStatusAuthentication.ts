import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusProviderStatusSchema } from './developmentStatusProviderStatus';

/** @experimental */
export const DevelopmentStatusAuthenticationSchema = apiObject({
  errors: z.array(z.unknown()).optional(),
  configErrors: z.array(z.unknown()).optional(),
  data: z.array(DevelopmentStatusProviderStatusSchema).optional(),
});

/** @experimental */
export type DevelopmentStatusAuthentication = z.infer<typeof DevelopmentStatusAuthenticationSchema>;

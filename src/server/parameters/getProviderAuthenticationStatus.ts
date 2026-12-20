import { z } from 'zod';

/** @experimental */
export const GetProviderAuthenticationStatusSchema = z.object({
  applicationType: z.array(z.string()),
});

/** @experimental */
export type GetProviderAuthenticationStatus = z.input<typeof GetProviderAuthenticationStatusSchema>;

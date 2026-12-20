import { z } from 'zod';

/** @experimental */
export const GetBrokenProvidersSchema = z.object({
  versionId: z.string(),
});

/** @experimental */
export type GetBrokenProviders = z.input<typeof GetBrokenProvidersSchema>;

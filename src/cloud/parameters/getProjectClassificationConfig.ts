import { z } from 'zod';

/** @experimental */
export const GetProjectClassificationConfigSchema = z.object({
  /** The project ID or project key (case-sensitive). */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type GetProjectClassificationConfig = z.input<typeof GetProjectClassificationConfigSchema>;

import { z } from 'zod';

/** @experimental */
export const GetDefaultProjectClassificationSchema = z.object({
  /** The project ID or project key (case-sensitive). */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type GetDefaultProjectClassification = z.input<typeof GetDefaultProjectClassificationSchema>;

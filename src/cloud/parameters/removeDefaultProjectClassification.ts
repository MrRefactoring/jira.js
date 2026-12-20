import { z } from 'zod';

/** @experimental */
export const RemoveDefaultProjectClassificationSchema = z.object({
  /** The project ID or project key (case-sensitive). */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type RemoveDefaultProjectClassification = z.input<typeof RemoveDefaultProjectClassificationSchema>;

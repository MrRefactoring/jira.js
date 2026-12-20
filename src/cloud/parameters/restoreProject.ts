import { z } from 'zod';

/** @experimental */
export const RestoreProjectSchema = z.object({
  /** The project ID or project key (case sensitive). */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type RestoreProject = z.input<typeof RestoreProjectSchema>;

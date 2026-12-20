import { z } from 'zod';

/** @experimental */
export const DeleteProjectAsyncSchema = z.object({
  /** The project ID or project key (case sensitive). */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type DeleteProjectAsync = z.input<typeof DeleteProjectAsyncSchema>;

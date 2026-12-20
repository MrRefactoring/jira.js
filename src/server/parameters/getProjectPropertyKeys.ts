import { z } from 'zod';

/** @experimental */
export const GetProjectPropertyKeysSchema = z.object({
  /** The project from which keys will be returned. */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type GetProjectPropertyKeys = z.input<typeof GetProjectPropertyKeysSchema>;

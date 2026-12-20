import { z } from 'zod';

/** @experimental */
export const GetProjectPropertySchema = z.object({
  /** The key of the property to return. */
  propertyKey: z.string(),
  /** The project from which the property will be returned. */
  projectIdOrKey: z.string(),
});

/** @experimental */
export type GetProjectProperty = z.input<typeof GetProjectPropertySchema>;

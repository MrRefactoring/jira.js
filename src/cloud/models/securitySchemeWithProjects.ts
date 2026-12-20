import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Details about an issue security scheme.
 *
 * @experimental
 */
export const SecuritySchemeWithProjectsSchema = apiObject({
  /** The default level ID of the issue security scheme. */
  defaultLevel: z.number().optional(),
  /** The description of the issue security scheme. */
  description: z.string().optional(),
  /** The ID of the issue security scheme. */
  id: z.number(),
  /** The name of the issue security scheme. */
  name: z.string(),
  /** The list of project IDs associated with the issue security scheme. */
  projectIds: z.array(z.number()).optional(),
  /** The URL of the issue security scheme. */
  self: z.string(),
});

/** @experimental */
export type SecuritySchemeWithProjects = z.infer<typeof SecuritySchemeWithProjectsSchema>;

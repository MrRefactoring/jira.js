import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Request for associating field schemes to projects.
 *
 * @experimental
 */
export const FieldSchemeToProjectsRequestSchema = apiObject({
  /** List of project IDs to associate with field schemes */
  projectIds: z.array(z.number()),
});

/** @experimental */
export type FieldSchemeToProjectsRequest = z.infer<typeof FieldSchemeToProjectsRequestSchema>;

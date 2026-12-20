import { z } from 'zod';

/** @experimental */
export const GetProjectsWithFieldSchemesSchema = z.object({
  /** The starting index of the returned projects. Base index: 0. */
  startAt: z.number().optional(),
  /** The maximum number of projects to return per page, maximum allowed value is 100. */
  maxResults: z.number().optional(),
  /** List of project ids to filter the results by. */
  projectId: z.array(z.number()),
});

/** @experimental */
export type GetProjectsWithFieldSchemes = z.input<typeof GetProjectsWithFieldSchemesSchema>;

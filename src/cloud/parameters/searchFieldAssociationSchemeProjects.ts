import { z } from 'zod';

/** @experimental */
export const SearchFieldAssociationSchemeProjectsSchema = z.object({
  /** The starting index of the returned projects. Base index: 0. */
  startAt: z.number().optional(),
  /** The maximum number of projects to return per page, maximum allowed value is 100. */
  maxResults: z.number().optional(),
  /** The project Ids to filter by, if empty then all projects belonging to a field association scheme will be returned */
  projectId: z.array(z.number()).optional(),
  query: z.string().optional(),
  /** The scheme id to search for associated projects */
  id: z.number(),
});

/** @experimental */
export type SearchFieldAssociationSchemeProjects = z.input<typeof SearchFieldAssociationSchemeProjectsSchema>;

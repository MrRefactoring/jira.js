import { z } from 'zod';

export const ListWorkspaceEventQueriesSchema = z.object({
  /** Opaque pagination cursor returned by a previous request. */
  cursor: z.string().optional(),
  /** Maximum number of event queries to return. */
  limit: z.number().optional(),
  /** Raw Jira or Confluence workspace ARI, such as `ari:cloud:jira::site/abc-123`. The client encodes the path segment. */
  workspaceId: z.string(),
});

export type ListWorkspaceEventQueries = z.input<typeof ListWorkspaceEventQueriesSchema>;

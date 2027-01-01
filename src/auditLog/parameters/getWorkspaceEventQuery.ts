import { z } from 'zod';

export const GetWorkspaceEventQuerySchema = z.object({
  /** Raw Jira or Confluence workspace ARI, such as `ari:cloud:jira::site/abc-123`. The client encodes the path segment. */
  workspaceId: z.string(),
  /** Unique event-query identifier. */
  queryId: z.string(),
});

export type GetWorkspaceEventQuery = z.input<typeof GetWorkspaceEventQuerySchema>;

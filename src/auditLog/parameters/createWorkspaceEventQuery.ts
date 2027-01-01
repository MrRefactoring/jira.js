import { z } from 'zod';
import { EventQueryCreateRequestSchema } from '../models';

export const CreateWorkspaceEventQuerySchema = z.object(EventQueryCreateRequestSchema.shape).extend({
  /** Raw Jira or Confluence workspace ARI, such as `ari:cloud:jira::site/abc-123`. The client encodes the path segment. */
  workspaceId: z.string(),
});

export type CreateWorkspaceEventQuery = z.input<typeof CreateWorkspaceEventQuerySchema>;

import { z } from 'zod';

export const GetEventActionsSchema = z.object({
  /**
   * A single BCP 47 language tag used to localize display content, for example `de-DE`. Omit the header to use US
   * English. Weighted language lists and quality values are not negotiated.
   */
  'Accept-Language': z.string().optional(),
  /** Raw Jira or Confluence workspace ARI, such as `ari:cloud:jira::site/abc-123`. The client encodes the path segment. */
  workspaceId: z.string(),
});

export type GetEventActions = z.input<typeof GetEventActionsSchema>;

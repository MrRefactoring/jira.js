import { z } from 'zod';
import { apiObject } from '#/core';
import { WorkspaceEventSchema } from './workspaceEvent';
import { PageLinksSchema } from './pageLinks';
import { WorkspaceEventPageMetaSchema } from './workspaceEventPageMeta';

export const WorkspaceEventPageSchema = apiObject({
  /** Events on the current page. */
  data: z.array(WorkspaceEventSchema),
  links: PageLinksSchema,
  meta: WorkspaceEventPageMetaSchema,
});

export type WorkspaceEventPage = z.infer<typeof WorkspaceEventPageSchema>;

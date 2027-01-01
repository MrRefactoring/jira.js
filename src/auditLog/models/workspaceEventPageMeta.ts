import { z } from 'zod';
import { apiObject } from '#/core';

export const WorkspaceEventPageMetaSchema = apiObject({
  /**
   * Total number of matching events when the retrieval backend can provide it reliably. Omitted for cursor pages
   * without an exact count.
   */
  total: z.number().optional(),
});

export type WorkspaceEventPageMeta = z.infer<typeof WorkspaceEventPageMetaSchema>;

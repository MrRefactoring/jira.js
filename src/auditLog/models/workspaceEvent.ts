import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { WorkspaceEventAttributesSchema } from './workspaceEventAttributes';
import { ApiLinksSchema } from './apiLinks';
import { MessageSchema } from './message';

export const WorkspaceEventSchema = apiObject({
  /** Unique event identifier. */
  id: z.string(),
  /** Resource type for workspace audit events. */
  type: openEnum(['events']),
  attributes: WorkspaceEventAttributesSchema,
  links: ApiLinksSchema.optional(),
  message: MessageSchema.optional(),
});

export type WorkspaceEvent = z.infer<typeof WorkspaceEventSchema>;

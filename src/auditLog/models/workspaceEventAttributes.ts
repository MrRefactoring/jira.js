import { z } from 'zod';
import { apiObject } from '#/core';
import { ActorSchema } from './actor';
import { EventObjectSchema } from './eventObject';
import { EventLocationSchema } from './eventLocation';

/** Public workspace event attributes. */
export const WorkspaceEventAttributesSchema = apiObject({
  /** Time at which the event occurred. */
  time: z.coerce.date(),
  /** Stable action identifier for the event. */
  action: z.string(),
  actor: ActorSchema,
  /** Containers to which the event belongs, when available. */
  container: z.array(EventObjectSchema).nullish(),
  /** Resources that provide context for the event. */
  context: z.array(EventObjectSchema),
  location: EventLocationSchema.optional(),
});

export type WorkspaceEventAttributes = z.infer<typeof WorkspaceEventAttributesSchema>;

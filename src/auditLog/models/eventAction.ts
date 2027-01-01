import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { EventActionAttributesSchema } from './eventActionAttributes';

export const EventActionSchema = apiObject({
  /** Lower-case, de-duplicated identifier accepted by the `action` event filter. */
  id: z.string(),
  /** Resource type for every event-action catalog entry. */
  type: openEnum(['event_actions']),
  attributes: EventActionAttributesSchema,
});

export type EventAction = z.infer<typeof EventActionSchema>;

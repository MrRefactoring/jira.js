import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { EventQueryAttributesSchema } from './eventQueryAttributes';
import { EventQueryLinksSchema } from './eventQueryLinks';

export const EventQuerySchema = apiObject({
  id: z.string(),
  type: openEnum(['eventQueries']),
  attributes: EventQueryAttributesSchema,
  links: EventQueryLinksSchema,
});

export type EventQuery = z.infer<typeof EventQuerySchema>;

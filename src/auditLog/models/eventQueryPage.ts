import { z } from 'zod';
import { apiObject } from '#/core';
import { EventQuerySchema } from './eventQuery';
import { PageLinksSchema } from './pageLinks';

export const EventQueryPageSchema = apiObject({
  data: z.array(EventQuerySchema),
  links: PageLinksSchema,
});

export type EventQueryPage = z.infer<typeof EventQueryPageSchema>;

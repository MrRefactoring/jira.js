import { z } from 'zod';
import { apiObject } from '#/core';
import { EventActionSchema } from './eventAction';
import { SelfLinkSchema } from './selfLink';
import { TotalMetaSchema } from './totalMeta';

export const EventActionPageSchema = apiObject({
  /** Unpaginated product catalog. The array is empty when no eligible actions are available and has no guaranteed order. */
  data: z.array(EventActionSchema),
  links: SelfLinkSchema,
  meta: TotalMetaSchema,
});

export type EventActionPage = z.infer<typeof EventActionPageSchema>;

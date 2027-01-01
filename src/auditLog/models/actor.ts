import { z } from 'zod';
import { apiObject } from '#/core';
import { ApiLinksSchema } from './apiLinks';
import { ActorAuthSchema } from './actorAuth';
import { OnBehalfOfSchema } from './onBehalfOf';
import { EventObjectSchema } from './eventObject';

export const ActorSchema = apiObject({
  id: z.string(),
  name: z.string().nullish(),
  email: z.string().nullish(),
  picture: z.url().nullish(),
  links: ApiLinksSchema.optional(),
  auth: ActorAuthSchema.optional(),
  onBehalfOf: OnBehalfOfSchema.optional(),
  app: EventObjectSchema.optional(),
});

export type Actor = z.infer<typeof ActorSchema>;

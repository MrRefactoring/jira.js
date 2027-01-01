import { z } from 'zod';
import { apiObject } from '#/core';

export const ActorAuthSchema = apiObject({
  authType: z.string().nullish(),
  tokenId: z.string().nullish(),
  tokenName: z.string().nullish(),
});

export type ActorAuth = z.infer<typeof ActorAuthSchema>;

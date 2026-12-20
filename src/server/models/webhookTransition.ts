import { z } from 'zod';
import { apiObject } from '#/core';

export const WebhookTransitionSchema = apiObject({
  workflow: z.string(),
  transition: z.string(),
});

export type WebhookTransition = z.infer<typeof WebhookTransitionSchema>;

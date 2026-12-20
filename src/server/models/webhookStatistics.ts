import { z } from 'zod';
import { apiObject } from '#/core';
import { WebhookInvocationSchema } from './webhookInvocation';

/** How a webhook has been delivering, over the window the instance keeps. */
export const WebhookStatisticsSchema = apiObject({
  counts: apiObject({
    errors: z.number().optional(),
    failures: z.number().optional(),
    successes: z.number().optional(),
    window: apiObject({
      /** Epoch milliseconds the window opened at. */
      start: z.number().optional(),
      /** How long the window is, in milliseconds. */
      duration: z.number().optional(),
    }).optional(),
  }).optional(),
  lastError: WebhookInvocationSchema.optional(),
  lastFailure: WebhookInvocationSchema.optional(),
  lastSuccess: WebhookInvocationSchema.optional(),
});

export type WebhookStatistics = z.infer<typeof WebhookStatisticsSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

export const WebhookInvocationSchema = apiObject({
  id: z.string().optional(),
  event: z.string().optional(),
  eventScope: apiObject({
    type: z.string().optional(),
    id: z.string().nullish(),
  }).optional(),
  duration: z.number().optional(),
  start: z.number().optional(),
  finish: z.number().optional(),
  request: apiObject({
    method: z.string().optional(),
    url: z.string().optional(),
    headers: z.record(z.string(), z.any()).optional(),
    body: z.string().optional(),
  }).optional(),
  result: apiObject({
    description: z.string().optional(),
    outcome: z.string().optional(),
    headers: z.record(z.string(), z.any()).optional(),
    statusCode: z.number().optional(),
    body: z.string().optional(),
    content: z.string().optional(),
    errorMessage: z.string().optional(),
  }).optional(),
});

export type WebhookInvocation = z.infer<typeof WebhookInvocationSchema>;

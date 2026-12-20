import { z } from 'zod';

export const GetLatestWebhookInvocationSchema = z.object({
  /** The id of the webhook. */
  webhookId: z.number(),
  event: z.string().optional(),
  outcome: z.union([z.string(), z.array(z.string())]).optional(),
});

export type GetLatestWebhookInvocation = z.input<typeof GetLatestWebhookInvocationSchema>;

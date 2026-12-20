import { z } from 'zod';

export const GetWebhookSchema = z.object({
  /** The id of the webhook. */
  webhookId: z.number(),
  statistics: z.boolean().optional(),
});

export type GetWebhook = z.input<typeof GetWebhookSchema>;

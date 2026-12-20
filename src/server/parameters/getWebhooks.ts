import { z } from 'zod';

export const GetWebhooksSchema = z.object({
  /** Filter by one or more events. */
  event: z.union([z.string(), z.array(z.string())]).optional(),
  /** Include delivery statistics with each webhook. */
  statistics: z.boolean().optional(),
  start: z.number().optional(),
  limit: z.number().optional(),
});

export type GetWebhooks = z.input<typeof GetWebhooksSchema>;

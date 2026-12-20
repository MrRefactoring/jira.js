import { z } from 'zod';
import { DevelopmentStatusUpdateRequestSchema } from '../models';

/** @experimental */
export const UpdateDevelopmentSummaryFromWebhookSchema = z.object(DevelopmentStatusUpdateRequestSchema.shape);

/** @experimental */
export type UpdateDevelopmentSummaryFromWebhook = z.input<typeof UpdateDevelopmentSummaryFromWebhookSchema>;

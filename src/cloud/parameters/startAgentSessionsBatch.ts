import { z } from 'zod';
import { BulkStartAgentSessionsBatchRequestSchema } from '../models';

/** @experimental */
export const StartAgentSessionsBatchSchema = z.object(BulkStartAgentSessionsBatchRequestSchema.shape);

/** @experimental */
export type StartAgentSessionsBatch = z.input<typeof StartAgentSessionsBatchSchema>;

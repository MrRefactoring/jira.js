import { z } from 'zod';
import { BulkStartUniformAgentSessionsRequestSchema } from '../models';

/** @experimental */
export const StartAgentForIssuesSchema = z.object(BulkStartUniformAgentSessionsRequestSchema.shape);

/** @experimental */
export type StartAgentForIssues = z.input<typeof StartAgentForIssuesSchema>;

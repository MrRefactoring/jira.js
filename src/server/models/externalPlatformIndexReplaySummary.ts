import { z } from 'zod';
import { apiObject } from '#/core';
import { ExternalPlatformIndexReplayEntrySchema } from './externalPlatformIndexReplayEntry';

/** @experimental */
export const ExternalPlatformIndexReplaySummarySchema = apiObject({
  lastConsumedOperation: ExternalPlatformIndexReplayEntrySchema.optional(),
  lastOperationInQueue: ExternalPlatformIndexReplayEntrySchema.optional(),
  queueSize: z.number().optional(),
});

/** @experimental */
export type ExternalPlatformIndexReplaySummary = z.infer<typeof ExternalPlatformIndexReplaySummarySchema>;

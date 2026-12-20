import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ExternalPlatformIndexReplayEntrySchema = apiObject({
  id: z.number().optional(),
  journalWriteTime: z.coerce.date().optional(),
});

/** @experimental */
export type ExternalPlatformIndexReplayEntry = z.infer<typeof ExternalPlatformIndexReplayEntrySchema>;

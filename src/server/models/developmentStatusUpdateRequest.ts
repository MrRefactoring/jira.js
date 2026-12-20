import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusUpdateRequestSchema = apiObject({
  issueKeys: z.array(z.string()).optional(),
  sourceId: z.string().optional(),
  sourceUrl: z.string().optional(),
});

/** @experimental */
export type DevelopmentStatusUpdateRequest = z.infer<typeof DevelopmentStatusUpdateRequestSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const AgentSessionModelOptionSchema = apiObject({
  id: z.string().optional(),
  label: z.string().optional(),
});

/** @experimental */
export type AgentSessionModelOption = z.infer<typeof AgentSessionModelOptionSchema>;

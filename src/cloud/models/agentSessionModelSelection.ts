import { z } from 'zod';
import { apiObject } from '#/core';
import { AgentSessionModelOptionSchema } from './agentSessionModelOption';

/** @experimental */
export const AgentSessionModelSelectionSchema = apiObject({
  defaultModelId: z.string().optional(),
  options: z.array(AgentSessionModelOptionSchema).optional(),
  required: z.boolean().optional(),
});

/** @experimental */
export type AgentSessionModelSelection = z.infer<typeof AgentSessionModelSelectionSchema>;

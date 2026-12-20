import { z } from 'zod';
import { apiObject } from '#/core';
import { AgentSessionSearchWorkItemResultSchema } from './agentSessionSearchWorkItemResult';

/**
 * Agent session summaries grouped by requested work item.
 *
 * @experimental
 */
export const AgentSessionSearchResponseSchema = apiObject({
  /** One group per visible work item, in request order, or one error per reference that failed. */
  workItems: z.array(AgentSessionSearchWorkItemResultSchema).optional(),
});

/** @experimental */
export type AgentSessionSearchResponse = z.infer<typeof AgentSessionSearchResponseSchema>;

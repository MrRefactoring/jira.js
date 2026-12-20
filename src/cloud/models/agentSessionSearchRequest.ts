import { z } from 'zod';
import { apiObject } from '#/core';
import { AgentSessionSearchWorkItemSchema } from './agentSessionSearchWorkItem';

/**
 * Work items whose agent sessions to list, each paged independently.
 *
 * @experimental
 */
export const AgentSessionSearchRequestSchema = apiObject({
  /**
   * Between 1 and 20 work item references. The limit applies to submitted entries, before keys and IDs that identify
   * the same work item are combined.
   */
  workItems: z.array(AgentSessionSearchWorkItemSchema).optional(),
});

/** @experimental */
export type AgentSessionSearchRequest = z.infer<typeof AgentSessionSearchRequestSchema>;

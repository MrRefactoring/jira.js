import { z } from 'zod';
import { apiObject } from '#/core';
import { AgentSessionSearchWorkItemErrorSchema } from './agentSessionSearchWorkItemError';
import { AgentSessionSummarySchema } from './agentSessionSummary';

/**
 * A page of session summaries, or an error, for one work item.
 *
 * @experimental
 */
export const AgentSessionSearchWorkItemResultSchema = apiObject({
  error: AgentSessionSearchWorkItemErrorSchema.optional(),
  /** The first spelling submitted for this work item. */
  issueIdOrKey: z.string().optional(),
  /** Pass as this work item's cursor to read its next page. Absent on the final page. */
  nextCursor: z.string().nullish(),
  /** Summaries on this page. Absent when error is set; empty when this page holds no supported sessions. */
  sessions: z.array(AgentSessionSummarySchema).nullish(),
});

/** @experimental */
export type AgentSessionSearchWorkItemResult = z.infer<typeof AgentSessionSearchWorkItemResultSchema>;

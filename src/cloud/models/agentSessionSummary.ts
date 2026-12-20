import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Public summary of one agent session on a work item. Contains no conversation content.
 *
 * @experimental
 */
export const AgentSessionSummarySchema = apiObject({
  /** Rovo agent ID. */
  agentId: z.string().nullish(),
  /** Agent display name. */
  agentName: z.string().nullish(),
  /** Advisory: the caller started this session and it is still running. Stopping reauthorizes when it runs. */
  canStop: z.boolean().optional(),
  /** Canonical conversation ID, accepted by the session detail operation. */
  conversationId: z.string().optional(),
  /** When the session state last changed, in ISO-8601 format. */
  lastStateChangeAt: z.string().nullish(),
  /** When the session started, in ISO-8601 format. */
  startedAt: z.string().nullish(),
  /** Account ID of the user who started the session. */
  startedByAccountId: z.string().nullish(),
  /** True only when the caller started this session. */
  startedByYou: z.boolean().optional(),
  /** Current session state, for example WORKING or INPUT_REQUIRED. */
  state: z.string().nullish(),
});

/** @experimental */
export type AgentSessionSummary = z.infer<typeof AgentSessionSummarySchema>;

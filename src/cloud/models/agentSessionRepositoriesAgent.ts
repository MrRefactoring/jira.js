import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The agent running the session.
 *
 * @experimental
 */
export const AgentSessionRepositoriesAgentSchema = apiObject({
  /** Rovo agent ID. */
  agentId: z.string().optional(),
});

/** @experimental */
export type AgentSessionRepositoriesAgent = z.infer<typeof AgentSessionRepositoriesAgentSchema>;

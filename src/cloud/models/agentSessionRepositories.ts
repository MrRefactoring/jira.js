import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { AgentSessionRepositoriesAgentSchema } from './agentSessionRepositoriesAgent';
import { AgentSessionPendingInteractionSchema } from './agentSessionPendingInteraction';
import { AgentSessionRepositorySearchSchema } from './agentSessionRepositorySearch';
import { AgentSessionRepositorySelectionSchema } from './agentSessionRepositorySelection';

/**
 * Verified repository choices or selection validation for one current repository action on an agent session. Does not
 * return conversation history or the latest reply.
 *
 * @experimental
 */
export const AgentSessionRepositoriesSchema = apiObject({
  agent: AgentSessionRepositoriesAgentSchema.optional(),
  /** Canonical conversation ID. */
  conversationId: z.string().optional(),
  /**
   * AVAILABLE: the authorized conversation and a complete visible message page were read for the current repository
   * action. NOT_AVAILABLE: that history could not be projected; no repository lookup ran.
   */
  conversationSnapshot: openEnum(['AVAILABLE', 'NOT_AVAILABLE']).optional(),
  /** Numeric work item ID. */
  issueId: z.string().optional(),
  /** Work item key. */
  issueKey: z.string().optional(),
  pendingInteraction: AgentSessionPendingInteractionSchema.optional(),
  repositorySearch: AgentSessionRepositorySearchSchema.optional(),
  repositorySelection: AgentSessionRepositorySelectionSchema.optional(),
  /** Current conversation state, for example INPUT_REQUIRED. */
  state: z.string().nullish(),
  /**
   * CONVERSATION: state came from the current authorized conversation read. ASSOCIATION: no current conversation state
   * was available, so public association state is shown.
   */
  stateSource: openEnum(['CONVERSATION', 'ASSOCIATION']).optional(),
});

/** @experimental */
export type AgentSessionRepositories = z.infer<typeof AgentSessionRepositoriesSchema>;

import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { AgentSessionModelSelectionSchema } from './agentSessionModelSelection';
import { AgentSessionPendingQuestionSchema } from './agentSessionPendingQuestion';
import { AgentSessionRepositoryChoiceSchema } from './agentSessionRepositoryChoice';

/**
 * A current outstanding question. Identifiers come from the runtime; a write must recheck them before answering.
 *
 * @experimental
 */
export const AgentSessionPendingInteractionSchema = apiObject({
  actionName: z.string().optional(),
  canSkip: z.boolean().optional(),
  invocationId: z.string().optional(),
  messageId: z.string().optional(),
  modelSelection: AgentSessionModelSelectionSchema.optional(),
  prompt: z.string().optional(),
  questions: z.array(AgentSessionPendingQuestionSchema).optional(),
  /**
   * Verified repository choices. Empty means none were supplied by a verified repository lookup; it does not describe
   * which repositories are connected.
   */
  repositories: z.array(AgentSessionRepositoryChoiceSchema).optional(),
  /** Whether this known input has an available native response transport. This is not write authorization. */
  supportedInMcp: z.boolean().optional(),
  supportedRepositoryHosts: z.array(z.string()).optional(),
  surfaceId: z.string().optional(),
  type: openEnum(['REPOSITORY_CHOICE', 'QUESTION_SET', 'A2UI_ACTION', 'UNSUPPORTED']).optional(),
});

/** @experimental */
export type AgentSessionPendingInteraction = z.infer<typeof AgentSessionPendingInteractionSchema>;

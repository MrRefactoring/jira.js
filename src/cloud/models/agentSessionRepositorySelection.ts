import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { AgentSessionRepositoryChoiceSchema } from './agentSessionRepositoryChoice';

/**
 * Validation of selectedRepositoryId against the current repository question, site and caller. Answer only when the
 * status is ACCEPTED and the identifiers still match the question being answered.
 *
 * @experimental
 */
export const AgentSessionRepositorySelectionSchema = apiObject({
  /** Runtime invocation ID of the validated question. */
  invocationId: z.string().nullish(),
  /** Runtime message ID of the validated question. */
  messageId: z.string().nullish(),
  repository: AgentSessionRepositoryChoiceSchema.optional(),
  /**
   * ACCEPTED: the repository is connected to this site, offered by the question and readable by you, and any SCM Write
   * access the question requires was confirmed. DENIED: required SCM access is missing. NOT_FOUND: the ID is not a
   * connected repository that this question accepts. UNAVAILABLE: access could not be verified; do not answer.
   * NOT_AVAILABLE: the session has no current repository question that can be answered here.
   */
  status: openEnum(['ACCEPTED', 'DENIED', 'NOT_FOUND', 'UNAVAILABLE', 'NOT_AVAILABLE']).optional(),
  /** Whether the question required SCM Write access and it was confirmed for this selection. */
  writeAccessVerified: z.boolean().optional(),
});

/** @experimental */
export type AgentSessionRepositorySelection = z.infer<typeof AgentSessionRepositorySelectionSchema>;

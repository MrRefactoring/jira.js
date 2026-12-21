import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * Outcome of a repository suggestions or name-search lookup on the dedicated repositories resource. Verified matches
 * are returned in pendingInteraction.repositories. A search never selects a repository.
 *
 * @experimental
 */
export const AgentSessionRepositorySearchSchema = apiObject({
  /**
   * COMPLETE: all eligible candidates in this bounded DevAI response were checked; this does not mean every connected
   * repository was enumerated. INCOMPLETE: a provider or permission lookup failed, or a known bound was reached; only
   * verified matches are returned, so try a narrower search. NOT_AVAILABLE: the session has no current repository
   * question that can be answered here; no search ran.
   */
  status: openEnum(['COMPLETE', 'INCOMPLETE', 'NOT_AVAILABLE']).optional(),
});

/** @experimental */
export type AgentSessionRepositorySearch = z.infer<typeof AgentSessionRepositorySearchSchema>;

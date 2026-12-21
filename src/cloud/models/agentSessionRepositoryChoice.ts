import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The canonical repository. Present only when ACCEPTED.
 *
 * @experimental
 */
export const AgentSessionRepositoryChoiceSchema = apiObject({
  id: z.string().optional(),
  name: z.string().optional(),
  provider: z.string().optional(),
  url: z.string().optional(),
});

/** @experimental */
export type AgentSessionRepositoryChoice = z.infer<typeof AgentSessionRepositoryChoiceSchema>;

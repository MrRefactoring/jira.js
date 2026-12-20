import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * One work item reference with optional paging.
 *
 * @experimental
 */
export const AgentSessionSearchWorkItemSchema = apiObject({
  /** The nextCursor returned for this work item by a previous call. */
  cursor: z.string().nullish(),
  /** Work item key or numeric ID. */
  issueIdOrKey: z.string().optional(),
  /** Maximum associations to read for this work item, from 1 to 25. Defaults to 20. */
  limit: z.number().nullish(),
});

/** @experimental */
export type AgentSessionSearchWorkItem = z.infer<typeof AgentSessionSearchWorkItemSchema>;

import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * A per-work-item error inside an HTTP 200 response.
 *
 * @experimental
 */
export const AgentSessionSearchWorkItemErrorSchema = apiObject({
  /**
   * JIRA_WORK_ITEM_NOT_VISIBLE: missing or not visible to the caller. INVALID_PAGING_OPTIONS: references to the same
   * work item supplied different limits or cursors, or the cursor does not belong to this work item.
   * AGENT_SESSIONS_UNAVAILABLE: sessions could not be read; retry later.
   */
  code: openEnum(['JIRA_WORK_ITEM_NOT_VISIBLE', 'INVALID_PAGING_OPTIONS', 'AGENT_SESSIONS_UNAVAILABLE']).optional(),
  /** Error message. */
  message: z.string().optional(),
});

/** @experimental */
export type AgentSessionSearchWorkItemError = z.infer<typeof AgentSessionSearchWorkItemErrorSchema>;

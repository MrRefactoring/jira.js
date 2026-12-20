import { BulkAgentSessionsResponseSchema, type BulkAgentSessionsResponse } from '../models/bulkAgentSessionsResponse';
import {
  AgentSessionSearchResponseSchema,
  type AgentSessionSearchResponse,
} from '../models/agentSessionSearchResponse';
import type { StartAgentSessionsBatch } from '../parameters/startAgentSessionsBatch';
import type { StartAgentForIssues } from '../parameters/startAgentForIssues';
import type { SearchAgentSessions } from '../parameters/searchAgentSessions';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Starts agent sessions for a batch of issues, with an agent and optional prompt specified per invocation. You can
 * submit between 1 and 50 invocations in one request, including multiple invocations for the same issue. Supply numeric
 * issue-ID strings and Rovo agent IDs. Session-start outcomes are returned inline; the agent's work continues
 * asynchronously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - Global bulk change
 *   [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).
 * - Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/)
 *   in all projects that contain the selected issues.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 *
 * @experimental
 */
export async function startAgentSessionsBatch(
  client: Client,
  parameters: StartAgentSessionsBatch,
  options?: RequestOptions,
): Promise<BulkAgentSessionsResponse> {
  const config: SendRequestOptions<BulkAgentSessionsResponse> = {
    url: '/rest/api/3/agents/bulk/invoke/batch',
    method: 'POST',
    body: {
      clientMutationId: parameters.clientMutationId,
      invocations: parameters.invocations,
    },
    schema: BulkAgentSessionsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Starts the same agent on between 1 and 50 issues, with an optional prompt shared by every invocation. Supply numeric
 * issue-ID strings, and a Rovo agent ID. Session-start outcomes are returned inline; the agent's work continues
 * asynchronously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - Global bulk change
 *   [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).
 * - Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/)
 *   in all projects that contain the selected issues.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 *
 * @experimental
 */
export async function startAgentForIssues(
  client: Client,
  parameters: StartAgentForIssues,
  options?: RequestOptions,
): Promise<BulkAgentSessionsResponse> {
  const config: SendRequestOptions<BulkAgentSessionsResponse> = {
    url: '/rest/api/3/agents/bulk/invoke/uniform',
    method: 'POST',
    body: {
      agentId: parameters.agentId,
      clientMutationId: parameters.clientMutationId,
      issueIds: parameters.issueIds,
      userPrompt: parameters.userPrompt,
    },
    schema: BulkAgentSessionsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Lists public summaries of the supported agent sessions on between 1 and 20 work items. Each work item is authorized
 * and paged independently: pass a work item's nextCursor as its cursor to read its next page. A page can be empty and
 * still return a nextCursor. A work item that is missing or not visible returns JIRA_WORK_ITEM_NOT_VISIBLE without
 * affecting the other work items. Summaries contain no conversation content.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** for each
 * work item,
 *
 * - Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/)
 *   in the project that contains the work item.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the work item.
 *
 * @experimental
 */
export async function searchAgentSessions(
  client: Client,
  parameters: SearchAgentSessions,
  options?: RequestOptions,
): Promise<AgentSessionSearchResponse> {
  const config: SendRequestOptions<AgentSessionSearchResponse> = {
    url: '/rest/api/3/agents/sessions/search',
    method: 'POST',
    body: {
      workItems: parameters.workItems,
    },
    schema: AgentSessionSearchResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

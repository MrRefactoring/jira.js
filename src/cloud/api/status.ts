import { type PageRequest, requestPages } from '#/core/pageRequest';
import { JiraStatusSchema, type JiraStatus } from '../models/jiraStatus';
import { PageOfStatusesSchema, type PageOfStatuses } from '../models/pageOfStatuses';
import {
  StatusProjectIssueTypeUsageDTOSchema,
  type StatusProjectIssueTypeUsageDTO,
} from '../models/statusProjectIssueTypeUsageDTO';
import { StatusProjectUsageDTOSchema, type StatusProjectUsageDTO } from '../models/statusProjectUsageDTO';
import { StatusWorkflowUsageDTOSchema, type StatusWorkflowUsageDTO } from '../models/statusWorkflowUsageDTO';
import type { GetStatusesById } from '../parameters/getStatusesById';
import type { CreateStatuses } from '../parameters/createStatuses';
import type { UpdateStatuses } from '../parameters/updateStatuses';
import type { DeleteStatusesById } from '../parameters/deleteStatusesById';
import type { GetStatusesByName } from '../parameters/getStatusesByName';
import type { SearchStatuses } from '../parameters/searchStatuses';
import type { GetProjectIssueTypeUsagesForStatus } from '../parameters/getProjectIssueTypeUsagesForStatus';
import type { GetProjectUsagesForStatus } from '../parameters/getProjectUsagesForStatus';
import type { GetWorkflowUsagesForStatus } from '../parameters/getWorkflowUsagesForStatus';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns a list of the statuses specified by one or more status IDs.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer projects_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 * - _Administer Jira_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 */
export function getStatusesById(
  client: Client,
  parameters: GetStatusesById,
  options?: RequestOptions,
): PageRequest<JiraStatus[]> {
  return requestPages(
    'getStatusesById',
    parameters,
    null,
    'single',
    async parameters => {
      const config: SendRequestOptions<JiraStatus[]> = {
        url: '/rest/api/3/statuses',
        method: 'GET',
        searchParams: {
          id: parameters.id,
        },
        schema: z.array(JiraStatusSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Creates statuses for a global or project scope.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer projects_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 * - _Administer Jira_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 */
export async function createStatuses(
  client: Client,
  parameters: CreateStatuses,
  options?: RequestOptions,
): Promise<JiraStatus[]> {
  const config: SendRequestOptions<JiraStatus[]> = {
    url: '/rest/api/3/statuses',
    method: 'POST',
    body: {
      scope: parameters.scope,
      statuses: parameters.statuses,
    },
    schema: z.array(JiraStatusSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates statuses by ID.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer projects_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 * - _Administer Jira_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 */
export async function updateStatuses(
  client: Client,
  parameters: UpdateStatuses,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/statuses',
    method: 'PUT',
    body: {
      statuses: parameters.statuses,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes statuses by ID.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer projects_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 * - _Administer Jira_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 */
export async function deleteStatusesById(
  client: Client,
  parameters: DeleteStatusesById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/statuses',
    method: 'DELETE',
    searchParams: {
      id: parameters.id,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a list of the statuses specified by one or more status names.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer projects_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 * - _Administer Jira_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 * - _Browse projects_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 */
export function getStatusesByName(
  client: Client,
  parameters: GetStatusesByName,
  options?: RequestOptions,
): PageRequest<JiraStatus[]> {
  return requestPages(
    'getStatusesByName',
    parameters,
    null,
    'single',
    async parameters => {
      const config: SendRequestOptions<JiraStatus[]> = {
        url: '/rest/api/3/statuses/byNames',
        method: 'GET',
        searchParams: {
          name: parameters.name,
          projectId: parameters.projectId,
        },
        schema: z.array(JiraStatusSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/#pagination) list of statuses
 * that match a search on name or project.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer projects_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 * - _Administer Jira_ [project permission.](https://confluence.atlassian.com/x/yodKLg)
 */
export function searchStatuses(
  client: Client,
  parameters?: SearchStatuses,
  options?: RequestOptions,
): PageRequest<PageOfStatuses, 'values'> {
  return requestPages(
    'searchStatuses',
    parameters,
    'values',
    'startAt',
    async parameters => {
      const config: SendRequestOptions<PageOfStatuses> = {
        url: '/rest/api/3/statuses/search',
        method: 'GET',
        searchParams: {
          projectId: parameters?.projectId,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          searchString: parameters?.searchString,
          statusCategory: parameters?.statusCategory,
          includeGlobalStatuses: parameters?.includeGlobalStatuses,
        },
        schema: PageOfStatusesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Returns a page of issue types in a project using a given status. */
export function getProjectIssueTypeUsagesForStatus(
  client: Client,
  parameters: GetProjectIssueTypeUsagesForStatus,
  options?: RequestOptions,
): PageRequest<StatusProjectIssueTypeUsageDTO, 'issueTypes.values'> {
  return requestPages(
    'getProjectIssueTypeUsagesForStatus',
    parameters,
    'issueTypes.values',
    'nextPageToken',
    async parameters => {
      const config: SendRequestOptions<StatusProjectIssueTypeUsageDTO> = {
        url: `/rest/api/3/statuses/${parameters.statusId}/project/${parameters.projectId}/issueTypeUsages`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
        },
        schema: StatusProjectIssueTypeUsageDTOSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Returns a page of projects using a given status. */
export function getProjectUsagesForStatus(
  client: Client,
  parameters: GetProjectUsagesForStatus,
  options?: RequestOptions,
): PageRequest<StatusProjectUsageDTO, 'projects.values'> {
  return requestPages(
    'getProjectUsagesForStatus',
    parameters,
    'projects.values',
    'nextPageToken',
    async parameters => {
      const config: SendRequestOptions<StatusProjectUsageDTO> = {
        url: `/rest/api/3/statuses/${parameters.statusId}/projectUsages`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
        },
        schema: StatusProjectUsageDTOSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Returns a page of workflows using a given status. */
export function getWorkflowUsagesForStatus(
  client: Client,
  parameters: GetWorkflowUsagesForStatus,
  options?: RequestOptions,
): PageRequest<StatusWorkflowUsageDTO, 'workflows.values'> {
  return requestPages(
    'getWorkflowUsagesForStatus',
    parameters,
    'workflows.values',
    'nextPageToken',
    async parameters => {
      const config: SendRequestOptions<StatusWorkflowUsageDTO> = {
        url: `/rest/api/3/statuses/${parameters.statusId}/workflowUsages`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
        },
        schema: StatusWorkflowUsageDTOSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * @deprecated Renamed to `searchStatuses`, which calls the same endpoint. This alias is removed in the next major
 *   version.
 */
export const search = searchStatuses;

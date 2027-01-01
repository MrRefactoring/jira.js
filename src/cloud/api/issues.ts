import { resolveJql } from '#/core/customFields';
import type { IssueSelection, SelectParameters, SelectedIssue } from '#/core/issueSelection';
import { type PageRequest, requestPages } from '#/core/pageRequest';
import { BulkChangelogResponseSchema, type BulkChangelogResponse } from '../models/bulkChangelogResponse';
import { IssueEventSchema, type IssueEvent } from '../models/issueEvent';
import { CreatedIssueSchema, type CreatedIssue } from '../models/createdIssue';
import { IssueArchivalSyncResponseSchema, type IssueArchivalSyncResponse } from '../models/issueArchivalSyncResponse';
import { CreatedIssuesSchema, type CreatedIssues } from '../models/createdIssues';
import { BulkIssueResultsSchema, type BulkIssueResults } from '../models/bulkIssueResults';
import {
  PageOfCreateMetaIssueTypesSchema,
  type PageOfCreateMetaIssueTypes,
} from '../models/pageOfCreateMetaIssueTypes';
import {
  PageOfCreateMetaIssueTypeWithFieldSchema,
  type PageOfCreateMetaIssueTypeWithField,
} from '../models/pageOfCreateMetaIssueTypeWithField';
import { IssueLimitReportResponseSchema, type IssueLimitReportResponse } from '../models/issueLimitReportResponse';
import { IssueSchema, type Issue } from '../models/issue';
import { PageChangelogSchema } from '../models/pageChangelog';
import type { Page } from '../models/page';
import type { Changelog } from '../models/changelog';
import { PageOfChangelogsSchema, type PageOfChangelogs } from '../models/pageOfChangelogs';
import { IssueUpdateMetadataSchema, type IssueUpdateMetadata } from '../models/issueUpdateMetadata';
import { TransitionsSchema, type Transitions } from '../models/transitions';
import {
  ExportArchivedIssuesTaskProgressResponseSchema,
  type ExportArchivedIssuesTaskProgressResponse,
} from '../models/exportArchivedIssuesTaskProgressResponse';
import type { GetBulkChangelogs } from '../parameters/getBulkChangelogs';
import type { CreateIssue } from '../parameters/createIssue';
import type { ArchiveIssuesByJql } from '../parameters/archiveIssuesByJql';
import type { ArchiveIssues } from '../parameters/archiveIssues';
import type { CreateIssues } from '../parameters/createIssues';
import type { BulkFetchIssues } from '../parameters/bulkFetchIssues';
import type { GetCreateIssueMetaIssueTypes } from '../parameters/getCreateIssueMetaIssueTypes';
import type { GetCreateIssueMetaIssueTypeId } from '../parameters/getCreateIssueMetaIssueTypeId';
import type { GetIssueAdfLimitReport } from '../parameters/getIssueAdfLimitReport';
import type { GetIssueLimitReport } from '../parameters/getIssueLimitReport';
import type { UnarchiveIssues } from '../parameters/unarchiveIssues';
import type { GetIssue } from '../parameters/getIssue';
import type { EditIssue } from '../parameters/editIssue';
import type { DeleteIssue } from '../parameters/deleteIssue';
import type { AssignIssue } from '../parameters/assignIssue';
import type { GetChangeLogs } from '../parameters/getChangeLogs';
import type { GetChangeLogsByIds } from '../parameters/getChangeLogsByIds';
import type { GetEditIssueMeta } from '../parameters/getEditIssueMeta';
import type { Notify } from '../parameters/notify';
import type { GetTransitions } from '../parameters/getTransitions';
import type { DoTransition } from '../parameters/doTransition';
import type { ExportArchivedIssues } from '../parameters/exportArchivedIssues';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Bulk fetch changelogs for multiple issues and filter by fields
 *
 * Returns a paginated list of all changelogs for given issues sorted by changelog date and issue IDs, starting from the
 * oldest changelog and smallest issue ID.
 *
 * Issues are identified by their ID or key, and optionally changelogs can be filtered by their field IDs. You can
 * request the changelogs of up to 1000 issues and can filter them by up to 10 field IDs.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the projects that the issues
 *   are in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issues.
 */
export function getBulkChangelogs(
  client: Client,
  parameters: GetBulkChangelogs,
  options?: RequestOptions,
): PageRequest<BulkChangelogResponse, 'issueChangeLogs'> {
  return requestPages({
    method: 'getBulkChangelogs',
    initial: parameters,
    key: 'issueChangeLogs',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<BulkChangelogResponse> = {
        url: '/rest/api/3/changelog/bulkfetch',
        method: 'POST',
        body: {
          fieldIds: parameters.fieldIds,
          issueIdsOrKeys: parameters.issueIdsOrKeys,
          maxResults: parameters.maxResults,
          nextPageToken: parameters.nextPageToken,
        },
        schema: BulkChangelogResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns all issue events.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getIssueEvents(client: Client, options?: RequestOptions): PageRequest<IssueEvent[]> {
  return requestPages({
    method: 'getIssueEvents',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<IssueEvent[]> = {
        url: '/rest/api/3/events',
        method: 'GET',
        schema: z.array(IssueEventSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates an issue or, where the option to create subtasks is enabled in Jira, a subtask. A transition may be applied,
 * to move the issue or subtask to a workflow step other than the default start step, and issue properties set.
 *
 * The content of the issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue
 * or subtask are determined using the [ Get create issue
 * metadata](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-createmeta-get).
 * These are the same fields that appear on the issue's create screen. Note that the `description`, `environment`, and
 * any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom
 * fields (`textfield`) accept a string and don't handle Atlassian Document Format content.
 *
 * Creating a subtask differs from creating an issue as follows:
 *
 * - `issueType` must be set to a subtask issue type (use [ Get create issue
 *   metadata](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-createmeta-get)
 *   to find subtask issue types).
 * - `parent` must contain the ID or key of the parent issue.
 *
 * In a next-gen project any issue may be made a child providing that the parent and child are members of the same
 * project.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * projects_ and _Create issues_ [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in
 * which the issue or subtask is created.
 */
export async function createIssue(
  client: Client,
  parameters: CreateIssue,
  options?: RequestOptions,
): Promise<CreatedIssue> {
  const richText = [
    parameters.fields?.description,
    parameters.fields?.environment,
    ...[...(parameters.update?.description ?? []), ...(parameters.update?.environment ?? [])].map(
      operation => operation.set,
    ),
    ...(parameters.update?.comment ?? []).flatMap(operation => [
      (operation.add as { body?: unknown } | undefined)?.body,
      (operation.edit as { body?: unknown } | undefined)?.body,
    ]),
    ...(parameters.update?.worklog ?? []).flatMap(operation => [
      (operation.add as { comment?: unknown } | undefined)?.comment,
      (operation.edit as { comment?: unknown } | undefined)?.comment,
    ]),
  ];

  if (richText.some(value => typeof value === 'string')) {
    if (richText.some(value => typeof value === 'object' && value !== null)) {
      throw new TypeError(
        'description, environment, comment bodies and worklog comments must all be wiki markup or all be documents, in fields and in update alike: v2 reads only strings and v3 only documents.',
      );
    }

    return client.sendRequest({
      url: '/rest/api/2/issue',
      method: 'POST',
      searchParams: {
        updateHistory: parameters.updateHistory,
        notifyUsers: parameters.notifyUsers,
      },
      body: {
        fields: parameters.fields,
        historyMetadata: parameters.historyMetadata,
        properties: parameters.properties,
        transition: parameters.transition,
        update: parameters.update,
      },
      signal: options?.signal,
    });
  }

  const config: SendRequestOptions<CreatedIssue> = {
    url: '/rest/api/3/issue',
    method: 'POST',
    searchParams: {
      updateHistory: parameters.updateHistory,
      preferFieldAssociatedErrors: parameters.preferFieldAssociatedErrors,
      notifyUsers: parameters.notifyUsers,
    },
    body: {
      fields: parameters.fields,
      historyMetadata: parameters.historyMetadata,
      properties: parameters.properties,
      transition: parameters.transition,
      update: parameters.update,
    },
    schema: CreatedIssueSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Enables admins to archive up to 100,000 issues in a single request using JQL, returning the URL to check the status
 * of the submitted request.
 *
 * You can use the [get
 * task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-rest-api-3-task-taskid-get)
 * and [cancel
 * task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-rest-api-3-task-taskid-cancel-post)
 * APIs to manage the request.
 *
 * **Note that:**
 *
 * - You can't archive subtasks directly, only through their parent issues
 * - You can only archive issues from software, service management, and business projects
 *
 * To check whether an issue is archived, and who archived it, use the `softArchived` field returned by [Get
 * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueidorkey-get)
 * and [Bulk fetch
 * issues](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-bulkfetch-post).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Jira admin
 * or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)
 *
 * **License required:** Premium or Enterprise
 *
 * **Signed-in users only:** This API can't be accessed anonymously.
 *
 * **Rate limiting:** Only a single request per jira instance can be active at any given time.
 *
 * @experimental
 */
export async function archiveIssuesByJql(
  client: Client,
  parameters: ArchiveIssuesByJql,
  options?: RequestOptions,
): Promise<string> {
  const config: SendRequestOptions<string> = {
    url: '/rest/api/3/issue/archive',
    method: 'POST',
    body: {
      jql: await resolveJql(client, parameters.jql),
    },
    schema: z.string(),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Enables admins to archive up to 1000 issues in a single request using issue ID/key, returning details of the issue(s)
 * archived in the process and the errors encountered, if any.
 *
 * **Note that:**
 *
 * - You can't archive subtasks directly, only through their parent issues
 * - You can only archive issues from software, service management, and business projects
 *
 * To check whether an issue is archived, and who archived it, use the `softArchived` field returned by [Get
 * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueidorkey-get)
 * and [Bulk fetch
 * issues](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-bulkfetch-post).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Jira admin
 * or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)
 *
 * **License required:** Premium or Enterprise
 *
 * **Signed-in users only:** This API can't be accessed anonymously.
 *
 * @experimental
 */
export async function archiveIssues(
  client: Client,
  parameters: ArchiveIssues,
  options?: RequestOptions,
): Promise<IssueArchivalSyncResponse> {
  const config: SendRequestOptions<IssueArchivalSyncResponse> = {
    url: '/rest/api/3/issue/archive',
    method: 'PUT',
    body: {
      issueIdsOrKeys: parameters.issueIdsOrKeys,
    },
    schema: IssueArchivalSyncResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Creates upto **50** issues and, where the option to create subtasks is enabled in Jira, subtasks. Transitions may be
 * applied, to move the issues or subtasks to a workflow step other than the default start step, and issue properties
 * set.
 *
 * The content of each issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue
 * or subtask are determined using the [ Get create issue
 * metadata](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-createmeta-get).
 * These are the same fields that appear on the issues' create screens. Note that the `description`, `environment`, and
 * any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom
 * fields (`textfield`) accept a string and don't handle Atlassian Document Format content.
 *
 * Creating a subtask differs from creating an issue as follows:
 *
 * - `issueType` must be set to a subtask issue type (use [ Get create issue
 *   metadata](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-createmeta-get)
 *   to find subtask issue types).
 * - `parent` the must contain the ID or key of the parent issue.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * projects_ and _Create issues_ [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in
 * which each issue or subtask is created.
 */
export async function createIssues(
  client: Client,
  parameters: CreateIssues,
  options?: RequestOptions,
): Promise<CreatedIssues> {
  const config: SendRequestOptions<CreatedIssues> = {
    url: '/rest/api/3/issue/bulk',
    method: 'POST',
    searchParams: {
      notifyUsers: parameters.notifyUsers,
    },
    body: {
      issueUpdates: parameters.issueUpdates,
    },
    schema: CreatedIssuesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the details for a set of requested issues.
 *
 * By default you can request up to 100 issues in a single call. You can request up to 1000 issues in a single call when
 * the request is shaped so that it can be served efficiently, that is, when _all_ of the following are true:
 *
 * - The `fields` parameter explicitly names at least one field to include — a request that contains only exclusions is
 *   **not** eligible, and neither are the `*all` and `*navigable` wildcards or the default navigable field set, because
 *   the number of resolved fields depends on the site's configuration;
 * - No more than 100 fields are explicitly included;
 * - None of the included fields returns multiple values (for example `comment`, `worklog`, or `attachment`); and
 * - The `expand` parameter does not include `changelog`, `editmeta`, `operations`, `renderedFields`, `transitions`, or
 *   `versionedRepresentations`.
 *
 * Requests that do not meet all of these conditions can include at most 100 issues; larger requests are rejected with a
 * 400 error.
 *
 * Each issue is identified by its ID or key, however, if the identifier doesn't match an issue, a case-insensitive
 * search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other
 * redirect is **not** returned.
 *
 * Issues will be returned in ascending `id` order. If there are errors, Jira will return a list of issues which
 * couldn't be fetched along with error messages.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Issues are
 * included in the response where the user has:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function bulkFetchIssues(
  client: Client,
  parameters: BulkFetchIssues,
  options?: RequestOptions,
): Promise<BulkIssueResults> {
  const config: SendRequestOptions<BulkIssueResults> = {
    url: '/rest/api/3/issue/bulkfetch',
    method: 'POST',
    body: {
      expand: parameters.expand,
      fields: parameters.fields,
      fieldsByKeys: parameters.fieldsByKeys,
      issueIdsOrKeys: parameters.issueIdsOrKeys,
      properties: parameters.properties,
    },
    schema: BulkIssueResultsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a page of issue type metadata for a specified project. Use the information to populate the requests in [
 * Create
 * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post) and
 * [Create
 * issues](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-bulk-post).
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Create
 * issues_ [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.
 */
export function getCreateIssueMetaIssueTypes(
  client: Client,
  parameters: GetCreateIssueMetaIssueTypes,
  options?: RequestOptions,
): PageRequest<PageOfCreateMetaIssueTypes, 'issueTypes'> {
  return requestPages({
    method: 'getCreateIssueMetaIssueTypes',
    initial: parameters,
    key: 'issueTypes',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageOfCreateMetaIssueTypes> = {
        url: `/rest/api/3/issue/createmeta/${parameters.projectIdOrKey}/issuetypes`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageOfCreateMetaIssueTypesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a page of field metadata for a specified project and issuetype id. Use the information to populate the
 * requests in [ Create
 * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post) and
 * [Create
 * issues](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-bulk-post).
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Create
 * issues_ [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.
 */
export function getCreateIssueMetaIssueTypeId(
  client: Client,
  parameters: GetCreateIssueMetaIssueTypeId,
  options?: RequestOptions,
): PageRequest<PageOfCreateMetaIssueTypeWithField, 'fields'> {
  return requestPages({
    method: 'getCreateIssueMetaIssueTypeId',
    initial: parameters,
    key: 'fields',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageOfCreateMetaIssueTypeWithField> = {
        url: `/rest/api/3/issue/createmeta/${parameters.projectIdOrKey}/issuetypes/${parameters.issueTypeId}`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageOfCreateMetaIssueTypeWithFieldSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns all issues whose ADF (rich text) field data breaches the universal ADF size limit.
 *
 * Unlike the issue limit report, which reports issues breaching per-issue entity _count_ limits, this endpoint reports
 * issues whose ADF field _byte size_ exceeds that limit. The reported ADF field types are `comment_adf`, `worklog_adf`,
 * `customfield_adf`, `description_adf` and `environment_adf`. The reported value for each issue is the number of
 * breaching entities for that field (always 1 for the single-value description and environment fields).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) is required for the project the
 *   issues are in. Results may be incomplete otherwise
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getIssueAdfLimitReport(
  client: Client,
  parameters?: GetIssueAdfLimitReport,
  options?: RequestOptions,
): Promise<IssueLimitReportResponse> {
  const config: SendRequestOptions<IssueLimitReportResponse> = {
    url: '/rest/api/3/issue/limit/adf/report',
    method: 'GET',
    searchParams: {
      isReturningKeys: parameters?.isReturningKeys,
      fieldType: parameters?.fieldType,
    },
    schema: IssueLimitReportResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns all issues breaching and approaching per-issue limits.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) is required for the project the
 *   issues are in. Results may be incomplete otherwise
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getIssueLimitReport(
  client: Client,
  parameters?: GetIssueLimitReport,
  options?: RequestOptions,
): Promise<IssueLimitReportResponse> {
  const config: SendRequestOptions<IssueLimitReportResponse> = {
    url: '/rest/api/3/issue/limit/report',
    method: 'GET',
    searchParams: {
      isReturningKeys: parameters?.isReturningKeys,
    },
    schema: IssueLimitReportResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Enables admins to unarchive up to 1000 issues in a single request using issue ID/key, returning details of the
 * issue(s) unarchived in the process and the errors encountered, if any.
 *
 * **Note that:**
 *
 * - You can't unarchive subtasks directly, only through their parent issues
 * - You can only unarchive issues from software, service management, and business projects
 *
 * To check whether an issue is archived, and who archived it, use the `softArchived` field returned by [Get
 * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueidorkey-get)
 * and [Bulk fetch
 * issues](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-bulkfetch-post).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Jira admin
 * or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)
 *
 * **License required:** Premium or Enterprise
 *
 * **Signed-in users only:** This API can't be accessed anonymously.
 *
 * @experimental
 */
export async function unarchiveIssues(
  client: Client,
  parameters: UnarchiveIssues,
  options?: RequestOptions,
): Promise<IssueArchivalSyncResponse> {
  const config: SendRequestOptions<IssueArchivalSyncResponse> = {
    url: '/rest/api/3/issue/unarchive',
    method: 'PUT',
    body: {
      issueIdsOrKeys: parameters.issueIdsOrKeys,
    },
    schema: IssueArchivalSyncResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the details for an issue.
 *
 * The issue is identified by its ID or key, however, if the identifier doesn't match an issue, a case-insensitive
 * search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other
 * redirect is **not** returned. The issue key returned in the response is the key of the issue found.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export function getIssue<const F extends IssueSelection = undefined, const E extends IssueSelection = undefined>(
  client: Client,
  parameters: SelectParameters<GetIssue, F, E>,
  options?: RequestOptions,
): Promise<SelectedIssue<Issue, F, E>>;
export function getIssue(client: Client, parameters: GetIssue, options?: RequestOptions): Promise<Issue>;
export async function getIssue(client: Client, parameters: GetIssue, options?: RequestOptions): Promise<Issue> {
  const config: SendRequestOptions<Issue> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      fieldsByKeys: parameters.fieldsByKeys,
      expand: parameters.expand,
      properties: parameters.properties,
      updateHistory: parameters.updateHistory,
      failFast: parameters.failFast,
    },
    schema: IssueSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Edits an issue. Issue properties may be updated as part of the edit. Please note that issue transition is not
 * supported and is ignored here. To transition an issue, please use [Transition
 * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueIdOrKey-transitions-post).
 *
 * The edits to the issue's fields are defined using `update` and `fields`. The fields that can be edited are determined
 * using [ Get edit issue
 * metadata](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueIdOrKey-editmeta-get).
 *
 * **Note:** This endpoint doesn't check screen configurations to determine if a field is editable. For more context,
 * see the [Deprecation of override screen
 * security](https://community.developer.atlassian.com/t/deprecation-of-override-screen-security/97153) announcement.
 *
 * The parent field may be set by key or ID. For standard issue types, the parent may be removed by setting
 * `update.parent.set.none` to _true_. Note that the `description`, `environment`, and any `textarea` type custom fields
 * (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a
 * string and don't handle Atlassian Document Format content.
 *
 * Connect apps having an app user with _Administer Jira_ [global
 * permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with _Administer
 * Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg), can override the screen security configuration
 * using `overrideScreenSecurity` and `overrideEditableFlag`.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Edit issues_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project
 *   that the issue is in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function editIssue(client: Client, parameters: EditIssue, options?: RequestOptions): Promise<void> {
  const richText = [
    parameters.fields?.description,
    parameters.fields?.environment,
    ...[...(parameters.update?.description ?? []), ...(parameters.update?.environment ?? [])].map(
      operation => operation.set,
    ),
    ...(parameters.update?.comment ?? []).flatMap(operation => [
      (operation.add as { body?: unknown } | undefined)?.body,
      (operation.edit as { body?: unknown } | undefined)?.body,
    ]),
    ...(parameters.update?.worklog ?? []).flatMap(operation => [
      (operation.add as { comment?: unknown } | undefined)?.comment,
      (operation.edit as { comment?: unknown } | undefined)?.comment,
    ]),
  ];

  if (richText.some(value => typeof value === 'string')) {
    if (richText.some(value => typeof value === 'object' && value !== null)) {
      throw new TypeError(
        'description, environment, comment bodies and worklog comments must all be wiki markup or all be documents, in fields and in update alike: v2 reads only strings and v3 only documents.',
      );
    }

    return client.sendRequest({
      url: `/rest/api/2/issue/${parameters.issueIdOrKey}`,
      method: 'PUT',
      searchParams: {
        notifyUsers: parameters.notifyUsers,
        overrideScreenSecurity: parameters.overrideScreenSecurity,
        overrideEditableFlag: parameters.overrideEditableFlag,
        returnIssue: parameters.returnIssue,
        expand: parameters.expand,
      },
      body: {
        fields: parameters.fields,
        historyMetadata: parameters.historyMetadata,
        properties: parameters.properties,
        transition: parameters.transition,
        update: parameters.update,
      },
      signal: options?.signal,
    });
  }

  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}`,
    method: 'PUT',
    searchParams: {
      notifyUsers: parameters.notifyUsers,
      overrideScreenSecurity: parameters.overrideScreenSecurity,
      overrideEditableFlag: parameters.overrideEditableFlag,
      returnIssue: parameters.returnIssue,
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    body: {
      fields: parameters.fields,
      historyMetadata: parameters.historyMetadata,
      properties: parameters.properties,
      transition: parameters.transition,
      update: parameters.update,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes an issue.
 *
 * An issue cannot be deleted if it has one or more subtasks. To delete an issue with subtasks, set `deleteSubtasks`.
 * This causes the issue's subtasks to be deleted with the issue.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Delete issues_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project
 *   containing the issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function deleteIssue(client: Client, parameters: DeleteIssue, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}`,
    method: 'DELETE',
    searchParams: {
      deleteSubtasks: parameters.deleteSubtasks,
      notifyUsers: parameters.notifyUsers,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Assigns an issue to a user. Use this operation when the calling user does not have the _Edit Issues_ permission but
 * has the _Assign issue_ permission for the project that the issue is in.
 *
 * If `name` or `accountId` is set to:
 *
 * - `"-1"`, the issue is assigned to the default assignee for the project.
 * - `null`, the issue is set to unassigned.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse Projects_ and _Assign Issues_ [ project permission](https://confluence.atlassian.com/x/yodKLg) for the
 *   project that the issue is in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function assignIssue(client: Client, parameters: AssignIssue, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/assignee`,
    method: 'PUT',
    searchParams: {
      notifyUsers: parameters.notifyUsers,
    },
    body: {
      accountId: parameters.accountId,
      accountType: parameters.accountType,
      active: parameters.active,
      appType: parameters.appType,
      applicationRoles: parameters.applicationRoles,
      avatarUrls: parameters.avatarUrls,
      displayName: parameters.displayName,
      emailAddress: parameters.emailAddress,
      expand: parameters.expand,
      groups: parameters.groups,
      guest: parameters.guest,
      locale: parameters.locale,
      self: parameters.self,
      timeZone: parameters.timeZone,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of all
 * changelogs for an issue sorted by date, starting from the oldest.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export function getChangeLogs(
  client: Client,
  parameters: GetChangeLogs,
  options?: RequestOptions,
): PageRequest<Page<Changelog>, 'values'> {
  return requestPages({
    method: 'getChangeLogs',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Changelog>> = {
        url: `/rest/api/3/issue/${parameters.issueIdOrKey}/changelog`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageChangelogSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns changelogs for an issue specified by a list of changelog IDs.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export function getChangeLogsByIds(
  client: Client,
  parameters: GetChangeLogsByIds,
  options?: RequestOptions,
): PageRequest<PageOfChangelogs, 'histories'> {
  return requestPages({
    method: 'getChangeLogsByIds',
    initial: parameters,
    key: 'histories',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageOfChangelogs> = {
        url: `/rest/api/3/issue/${parameters.issueIdOrKey}/changelog/list`,
        method: 'POST',
        body: {
          changelogIds: parameters.changelogIds,
        },
        schema: PageOfChangelogsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the edit screen fields for an issue that are visible to and editable by the user. Use the information to
 * populate the requests in [Edit
 * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueIdOrKey-put).
 *
 * This endpoint will check for these conditions:
 *
 * 1. Field is available on a field screen - through screen, screen scheme, issue type screen scheme, and issue type scheme
 *    configuration. `overrideScreenSecurity=true` skips this condition.
 * 2. Field is visible in the [field
 *    configuration](https://support.atlassian.com/jira-cloud-administration/docs/change-a-field-configuration/).
 *    `overrideScreenSecurity=true` skips this condition.
 * 3. Field is shown on the issue: each field has different conditions here. For example: Attachment field only shows if
 *    attachments are enabled. Assignee only shows if user has permissions to assign the issue.
 * 4. If a field is custom then it must have valid custom field context, applicable for its project and issue type. All
 *    system fields are assumed to have context in all projects and all issue types.
 * 5. Issue has a project, issue type, and status defined.
 * 6. Issue is assigned to a valid workflow, and the current status has assigned a workflow step.
 *    `overrideEditableFlag=true` skips this condition.
 * 7. The current workflow step is editable. This is true by default, but [can be disabled by
 *    setting](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) the
 *    `jira.issue.editable` property to `false`. `overrideEditableFlag=true` skips this condition.
 * 8. User has [Edit issues
 *    permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/).
 * 9. Workflow permissions allow editing a field. This is true by default but [can be
 *    modified](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) using
 *    `jira.permission.*` workflow properties.
 *
 * Fields hidden using [Issue layout settings
 * page](https://support.atlassian.com/jira-software-cloud/docs/configure-field-layout-in-the-issue-view/) remain
 * editable.
 *
 * Connect apps having an app user with _Administer Jira_ [global
 * permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with _Administer
 * Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg), can return additional details using:
 *
 * - `overrideScreenSecurity` When this flag is `true`, then this endpoint skips checking if fields are available through
 *   screens, and field configuration (conditions 1. and 2. from the list above).
 * - `overrideEditableFlag` When this flag is `true`, then this endpoint skips checking if workflow is present and if the
 *   current step is editable (conditions 6. and 7. from the list above).
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 *
 * Note: For any fields to be editable the user must have the _Edit issues_ [project
 * permission](https://confluence.atlassian.com/x/yodKLg) for the issue.
 */
export async function getEditIssueMeta(
  client: Client,
  parameters: GetEditIssueMeta,
  options?: RequestOptions,
): Promise<IssueUpdateMetadata> {
  const config: SendRequestOptions<IssueUpdateMetadata> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/editmeta`,
    method: 'GET',
    searchParams: {
      overrideScreenSecurity: parameters.overrideScreenSecurity,
      overrideEditableFlag: parameters.overrideEditableFlag,
    },
    schema: IssueUpdateMetadataSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Creates an email notification for an issue and adds it to the mail queue.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function notify(client: Client, parameters: Notify, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/notify`,
    method: 'POST',
    body: {
      htmlBody: parameters.htmlBody,
      restrict: parameters.restrict,
      subject: parameters.subject,
      textBody: parameters.textBody,
      to: parameters.to,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns either all transitions or a transition that can be performed by the user on an issue, based on the issue's
 * status.
 *
 * Note, if a request is made for a transition that does not exist or cannot be performed on the issue, given its
 * status, the response will return any empty transitions list.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required: A list or
 * transition is returned only when the user has:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 *
 * However, if the user does not have the _Transition issues_ [ project
 * permission](https://confluence.atlassian.com/x/yodKLg) the response will not list any transitions.
 */
export function getTransitions(
  client: Client,
  parameters: GetTransitions,
  options?: RequestOptions,
): PageRequest<Transitions, 'transitions'> {
  return requestPages({
    method: 'getTransitions',
    initial: parameters,
    key: 'transitions',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Transitions> = {
        url: `/rest/api/3/issue/${parameters.issueIdOrKey}/transitions`,
        method: 'GET',
        searchParams: {
          expand: parameters.expand,
          transitionId: parameters.transitionId,
          skipRemoteOnlyCondition: parameters.skipRemoteOnlyCondition,
          includeUnavailableTransitions: parameters.includeUnavailableTransitions,
          sortByOpsBarAndStatus: parameters.sortByOpsBarAndStatus,
        },
        schema: TransitionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Performs an issue transition and, if the transition has a screen, updates the fields from the transition screen.
 *
 * SortByCategory To update the fields on the transition screen, specify the fields in the `fields` or `update`
 * parameters in the request body. Get details about the fields using [ Get
 * transitions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueIdOrKey-transitions-get)
 * with the `transitions.fields` expand.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Transition issues_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the
 *   project that the issue is in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function doTransition(client: Client, parameters: DoTransition, options?: RequestOptions): Promise<void> {
  const richText = [
    parameters.fields?.description,
    parameters.fields?.environment,
    ...[...(parameters.update?.description ?? []), ...(parameters.update?.environment ?? [])].map(
      operation => operation.set,
    ),
    ...(parameters.update?.comment ?? []).flatMap(operation => [
      (operation.add as { body?: unknown } | undefined)?.body,
      (operation.edit as { body?: unknown } | undefined)?.body,
    ]),
    ...(parameters.update?.worklog ?? []).flatMap(operation => [
      (operation.add as { comment?: unknown } | undefined)?.comment,
      (operation.edit as { comment?: unknown } | undefined)?.comment,
    ]),
  ];

  if (richText.some(value => typeof value === 'string')) {
    if (richText.some(value => typeof value === 'object' && value !== null)) {
      throw new TypeError(
        'description, environment, comment bodies and worklog comments must all be wiki markup or all be documents, in fields and in update alike: v2 reads only strings and v3 only documents.',
      );
    }

    return client.sendRequest({
      url: `/rest/api/2/issue/${parameters.issueIdOrKey}/transitions`,
      method: 'POST',
      searchParams: { notifyUsers: parameters.notifyUsers },
      body: {
        fields: parameters.fields,
        historyMetadata: parameters.historyMetadata,
        properties: parameters.properties,
        transition: parameters.transition,
        update: parameters.update,
      },
      signal: options?.signal,
    });
  }

  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/transitions`,
    method: 'POST',
    searchParams: {
      preferFieldAssociatedErrors: parameters.preferFieldAssociatedErrors,
      notifyUsers: parameters.notifyUsers,
    },
    body: {
      fields: parameters.fields,
      historyMetadata: parameters.historyMetadata,
      properties: parameters.properties,
      transition: parameters.transition,
      update: parameters.update,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Enables admins to retrieve details of all archived issues. Upon a successful request, the admin who submitted it will
 * receive an email with a link to download a CSV file with the issue details.
 *
 * Note that this API only exports the values of system fields and archival-specific fields (`ArchivedBy` and
 * `ArchivedDate`). Custom fields aren't supported.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Jira admin
 * or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)
 *
 * **License required:** Premium or Enterprise
 *
 * **Signed-in users only:** This API can't be accessed anonymously.
 *
 * **Rate limiting:** Only a single request can be active at any given time.
 *
 * @experimental
 */
export async function exportArchivedIssues(
  client: Client,
  parameters: ExportArchivedIssues,
  options?: RequestOptions,
): Promise<ExportArchivedIssuesTaskProgressResponse> {
  const config: SendRequestOptions<ExportArchivedIssuesTaskProgressResponse> = {
    url: '/rest/api/3/issues/archive/export',
    method: 'PUT',
    body: {
      archivedBy: parameters.archivedBy,
      archivedDateRange: parameters.archivedDateRange,
      issueTypes: parameters.issueTypes,
      projects: parameters.projects,
      reporters: parameters.reporters,
    },
    schema: ExportArchivedIssuesTaskProgressResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

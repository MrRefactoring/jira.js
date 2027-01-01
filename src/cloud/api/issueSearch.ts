import { resolveJql } from '#/core/customFields';
import type { IssueSelection, SelectParameters, SelectedPage } from '#/core/issueSelection';
import { type PageRequest, requestPages } from '#/core/pageRequest';
import { IssuePickerSuggestionsSchema, type IssuePickerSuggestions } from '../models/issuePickerSuggestions';
import { IssueMatchesSchema, type IssueMatches } from '../models/issueMatches';
import { JQLCountResultsSchema, type JQLCountResults } from '../models/jqlCountResults';
import { SearchAndReconcileResultsSchema, type SearchAndReconcileResults } from '../models/searchAndReconcileResults';
import type { GetIssuePickerResource } from '../parameters/getIssuePickerResource';
import type { MatchIssues } from '../parameters/matchIssues';
import type { CountIssues } from '../parameters/countIssues';
import type { SearchIssues } from '../parameters/searchIssues';
import type { SearchIssuesPost } from '../parameters/searchIssuesPost';
import { type Client, type RequestOptions, type SendRequestOptions } from '#/core';

/**
 * Returns lists of issues matching a query string. Use this resource to provide auto-completion suggestions when the
 * user is looking for an issue using a word or string.
 *
 * This operation returns two lists:
 *
 * - `History Search` which includes issues from the user's history of created, edited, or viewed issues that contain the
 *   string in the `query` parameter.
 * - `Current Search` which includes issues that match the JQL expression in `currentJQL` and contain the string in the
 *   `query` parameter.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export function getIssuePickerResource(
  client: Client,
  parameters?: GetIssuePickerResource,
  options?: RequestOptions,
): PageRequest<IssuePickerSuggestions, 'sections'> {
  return requestPages({
    method: 'getIssuePickerResource',
    initial: parameters,
    key: 'sections',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<IssuePickerSuggestions> = {
        url: '/rest/api/3/issue/picker',
        method: 'GET',
        searchParams: {
          query: parameters?.query,
          currentJQL: await resolveJql(client, parameters?.currentJQL),
          currentIssueKey: parameters?.currentIssueKey,
          currentProjectId: parameters?.currentProjectId,
          showSubTasks: parameters?.showSubTasks,
          showSubTaskParent: parameters?.showSubTaskParent,
        },
        schema: IssuePickerSuggestionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Checks whether one or more issues would be returned by one or more JQL queries. Up to 10 JQL queries can be specified
 * and up to 50 issue IDs included in the request.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None,
 * however, issues are only matched against JQL queries where the user has:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function matchIssues(
  client: Client,
  parameters: MatchIssues,
  options?: RequestOptions,
): Promise<IssueMatches> {
  const config: SendRequestOptions<IssueMatches> = {
    url: '/rest/api/3/jql/match',
    method: 'POST',
    body: {
      issueIds: parameters.issueIds,
      jqls: await Promise.all(parameters.jqls.map(query => resolveJql(client, query))),
    },
    schema: IssueMatchesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Provide an estimated count of the issues that match the [JQL](https://confluence.atlassian.com/x/egORLQ). Recent
 * updates might not be immediately visible in the returned output. This endpoint requires JQL to be bounded.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Issues are
 * included in the response where the user has:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function countIssues(
  client: Client,
  parameters: CountIssues,
  options?: RequestOptions,
): Promise<JQLCountResults> {
  const config: SendRequestOptions<JQLCountResults> = {
    url: '/rest/api/3/search/approximate-count',
    method: 'POST',
    body: {
      jql: await resolveJql(client, parameters.jql),
    },
    schema: JQLCountResultsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately
 * visible in the returned search results. If you need
 * [read-after-write](https://developer.atlassian.com/cloud/jira/platform/search-and-reconcile/) consistency, you can
 * utilize the `reconcileIssues` parameter to ensure stronger consistency assurances. This operation can be accessed
 * anonymously.
 *
 * If the JQL query expression is too large to be encoded as a query parameter, use the
 * [POST](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-search/#api-rest-api-3-search-post)
 * version of this resource.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Issues are
 * included in the response where the user has:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export function searchIssues<const F extends IssueSelection = undefined, const E extends IssueSelection = undefined>(
  client: Client,
  parameters: SelectParameters<SearchIssues, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SearchAndReconcileResults, F, E>, 'issues'>;
export function searchIssues(
  client: Client,
  parameters?: SearchIssues,
  options?: RequestOptions,
): PageRequest<SearchAndReconcileResults, 'issues'>;
export function searchIssues(
  client: Client,
  parameters?: SearchIssues,
  options?: RequestOptions,
): PageRequest<SearchAndReconcileResults, 'issues'> {
  return requestPages({
    method: 'searchIssues',
    initial: parameters,
    key: 'issues',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SearchAndReconcileResults> = {
        url: '/rest/api/3/search/jql',
        method: 'GET',
        searchParams: {
          jql: await resolveJql(client, parameters?.jql),
          nextPageToken: parameters?.nextPageToken,
          maxResults: parameters?.maxResults,
          fields: parameters?.fields,
          expand: parameters?.expand,
          properties: parameters?.properties,
          fieldsByKeys: parameters?.fieldsByKeys,
          failFast: parameters?.failFast,
          reconcileIssues: parameters?.reconcileIssues,
          includeArchivedProjects: parameters?.includeArchivedProjects,
        },
        schema: SearchAndReconcileResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately
 * visible in the returned search results. If you need
 * [read-after-write](https://developer.atlassian.com/cloud/jira/platform/search-and-reconcile/) consistency, you can
 * utilize the `reconcileIssues` parameter to ensure stronger consistency assurances. This operation can be accessed
 * anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Issues are
 * included in the response where the user has:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export function searchIssuesPost<
  const F extends IssueSelection = undefined,
  const E extends IssueSelection = undefined,
>(
  client: Client,
  parameters: SelectParameters<SearchIssuesPost, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SearchAndReconcileResults, F, E>, 'issues'>;
export function searchIssuesPost(
  client: Client,
  parameters: SearchIssuesPost,
  options?: RequestOptions,
): PageRequest<SearchAndReconcileResults, 'issues'>;
export function searchIssuesPost(
  client: Client,
  parameters: SearchIssuesPost,
  options?: RequestOptions,
): PageRequest<SearchAndReconcileResults, 'issues'> {
  return requestPages({
    method: 'searchIssuesPost',
    initial: parameters,
    key: 'issues',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SearchAndReconcileResults> = {
        url: '/rest/api/3/search/jql',
        method: 'POST',
        body: {
          expand: parameters.expand,
          fields: parameters.fields,
          fieldsByKeys: parameters.fieldsByKeys,
          includeArchivedProjects: parameters.includeArchivedProjects,
          jql: await resolveJql(client, parameters.jql),
          maxResults: parameters.maxResults,
          nextPageToken: parameters.nextPageToken,
          properties: parameters.properties,
          reconcileIssues: parameters.reconcileIssues,
        },
        schema: SearchAndReconcileResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * @deprecated Renamed to `searchIssues`, which calls the same endpoint. This alias is removed in the next major
 *   version.
 */
export const searchAndReconsileIssuesUsingJql = searchIssues;

/**
 * @deprecated Renamed to `searchIssuesPost`, which calls the same endpoint. This alias is removed in the next major
 *   version.
 */
export const searchAndReconsileIssuesUsingJqlPost = searchIssuesPost;

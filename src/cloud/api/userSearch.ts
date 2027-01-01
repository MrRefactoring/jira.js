import { type PageRequest, requestPages } from '#/core/pageRequest';
import { DashboardUserSchema, type DashboardUser } from '../models/dashboardUser';
import { FoundUsersSchema, type FoundUsers } from '../models/foundUsers';
import { PageUserSchema } from '../models/pageUser';
import type { Page } from '../models/page';
import { PageUserKeySchema } from '../models/pageUserKey';
import type { UserKey } from '../models/userKey';
import type { FindBulkAssignableUsers } from '../parameters/findBulkAssignableUsers';
import type { FindAssignableUsers } from '../parameters/findAssignableUsers';
import type { FindUsersWithAllPermissions } from '../parameters/findUsersWithAllPermissions';
import type { FindUsersForPicker } from '../parameters/findUsersForPicker';
import type { FindUsers } from '../parameters/findUsers';
import type { FindUsersByQuery } from '../parameters/findUsersByQuery';
import type { FindUserKeysByQuery } from '../parameters/findUserKeysByQuery';
import type { FindUsersWithBrowsePermission } from '../parameters/findUsersWithBrowsePermission';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns a list of users who can be assigned issues in one or more projects. The list may be restricted to users whose
 * attributes match a string.
 *
 * This operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and
 * then returns only the users from that range that can be assigned issues in the projects. This means the operation
 * usually returns fewer users than specified in `maxResults`. To get all the users who can be assigned issues in the
 * projects, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * Privacy controls are applied to the response based on the users' preferences. This could mean, for example, that the
 * user's email address is hidden. See the [Profile visibility
 * overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for each project specified in
 * `projectKeys`.
 */
export function findBulkAssignableUsers(
  client: Client,
  parameters: FindBulkAssignableUsers,
  options?: RequestOptions,
): PageRequest<DashboardUser[]> {
  return requestPages({
    method: 'findBulkAssignableUsers',
    initial: parameters,
    key: null,
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DashboardUser[]> = {
        url: '/rest/api/3/user/assignable/multiProjectSearch',
        method: 'GET',
        searchParams: {
          query: parameters.query,
          accountId: parameters.accountId,
          projectKeys: parameters.projectKeys,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: z.array(DashboardUserSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a list of users that can be assigned to an issue. Use this operation to find the list of users who can be
 * assigned to:
 *
 * - A new issue, by providing the `projectKeyOrId`.
 * - An updated issue, by providing the `issueKey` or `issueId`.
 * - To an issue during a transition (workflow action), by providing the `issueKey` or `issueId` and the transition id in
 *   `actionDescriptorId`. You can obtain the IDs of an issue's valid transitions using the `transitions` option in the
 *   `expand` parameter of [ Get
 *   issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueIdOrKey-get).
 *
 * In all these cases, you can pass an account ID to determine if a user can be assigned to an issue. The user is
 * returned in the response if they can be assigned to the issue or issue transition.
 *
 * This operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and
 * then returns only the users from that range that can be assigned the issue. This means the operation usually returns
 * fewer users than specified in `maxResults`. To get all the users who can be assigned the issue, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * Privacy controls are applied to the response based on the users' preferences. This could mean, for example, that the
 * user's email address is hidden. See the [Profile visibility
 * overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg) or _Assign issues_ [project
 * permission](https://confluence.atlassian.com/x/yodKLg)
 */
export function findAssignableUsers(
  client: Client,
  parameters?: FindAssignableUsers,
  options?: RequestOptions,
): PageRequest<DashboardUser[]> {
  return requestPages({
    method: 'findAssignableUsers',
    initial: parameters,
    key: null,
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DashboardUser[]> = {
        url: '/rest/api/3/user/assignable/search',
        method: 'GET',
        searchParams: {
          query: parameters?.query,
          sessionId: parameters?.sessionId,
          accountId: parameters?.accountId,
          project: parameters?.project,
          issueKey: parameters?.issueKey,
          issueId: parameters?.issueId,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          actionDescriptorId: parameters?.actionDescriptorId,
          recommend: parameters?.recommend,
          accountType: parameters?.accountType,
          appType: parameters?.appType,
        },
        schema: z.array(DashboardUserSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a list of users who fulfill these criteria:
 *
 * - Their user attributes match a search string.
 * - They have a set of permissions for a project or issue.
 *
 * If no search string is provided, a list of all users with the permissions is returned.
 *
 * This operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and
 * then returns only the users from that range that match the search string and have permission for the project or
 * issue. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who
 * match the search string and have permission for the project or issue, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * Privacy controls are applied to the response based on the users' preferences. This could mean, for example, that the
 * user's email address is hidden. See the [Profile visibility
 * overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg), to get users for any project.
 * - _Administer Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for a project, to get users for
 *   that project.
 */
export function findUsersWithAllPermissions(
  client: Client,
  parameters: FindUsersWithAllPermissions,
  options?: RequestOptions,
): PageRequest<DashboardUser[]> {
  return requestPages({
    method: 'findUsersWithAllPermissions',
    initial: parameters,
    key: null,
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DashboardUser[]> = {
        url: '/rest/api/3/user/permission/search',
        method: 'GET',
        searchParams: {
          query: parameters.query,
          accountId: parameters.accountId,
          permissions: Array.isArray(parameters.permissions)
            ? parameters.permissions.join(',')
            : parameters.permissions,
          issueKey: parameters.issueKey,
          projectKey: parameters.projectKey,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: z.array(DashboardUserSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a list of users whose attributes match the query term. The returned object includes the `html` field where
 * the matched query term is highlighted with the HTML strong tag. A list of account IDs can be provided to exclude
 * users from the results.
 *
 * This operation takes the users in the range defined by `maxResults`, up to the thousandth user, and then returns only
 * the users from that range that match the query term. This means the operation usually returns fewer users than
 * specified in `maxResults`. To get all the users who match the query term, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * Privacy controls are applied to the response based on the users' preferences. This could mean, for example, that the
 * user's email address is hidden. See the [Profile visibility
 * overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users
 * without the required permission return search results for an exact name match only.
 */
export function findUsersForPicker(
  client: Client,
  parameters: FindUsersForPicker,
  options?: RequestOptions,
): PageRequest<FoundUsers, 'users'> {
  return requestPages({
    method: 'findUsersForPicker',
    initial: parameters,
    key: 'users',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<FoundUsers> = {
        url: '/rest/api/3/user/picker',
        method: 'GET',
        searchParams: {
          query: parameters.query,
          maxResults: parameters.maxResults,
          showAvatar: parameters.showAvatar,
          excludeAccountIds: parameters.excludeAccountIds,
          avatarSize: parameters.avatarSize,
          excludeConnectUsers: parameters.excludeConnectUsers,
        },
        schema: FoundUsersSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a list of active users that match the search string and property.
 *
 * This operation first applies a filter to match the search string and property, and then takes the filtered users in
 * the range defined by `startAt` and `maxResults`, up to the thousandth user. To get all the users who match the search
 * string and property, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * This operation can be accessed anonymously.
 *
 * Privacy controls are applied to the response based on the users' preferences. This could mean, for example, that the
 * user's email address is hidden. See the [Profile visibility
 * overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls or calls by users
 * without the required permission return empty search results.
 */
export function findUsers(
  client: Client,
  parameters?: FindUsers,
  options?: RequestOptions,
): PageRequest<DashboardUser[]> {
  return requestPages({
    method: 'findUsers',
    initial: parameters,
    key: null,
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DashboardUser[]> = {
        url: '/rest/api/3/user/search',
        method: 'GET',
        searchParams: {
          query: parameters?.query,
          username: parameters?.username,
          accountId: parameters?.accountId,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          property: parameters?.property,
        },
        schema: z.array(DashboardUserSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Finds users with a structured query and returns a
 * [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of user details.
 *
 * This operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and
 * then returns only the users from that range that match the structured query. This means the operation usually returns
 * fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * The query statements are:
 *
 * - `is assignee of PROJ` Returns the users that are assignees of at least one issue in project _PROJ_.
 * - `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues _PROJ-1_ or _PROJ-2_.
 * - `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues _PROJ-1_ or _PROJ-2_.
 * - `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues _PROJ-1_ or _PROJ-2_.
 * - `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues _PROJ-1_ or _PROJ-2_.
 * - `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues _PROJ-1_ or _PROJ-2_.
 * - `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues _PROJ-1_ or _PROJ-2_.
 * - `[propertyKey].entity.property.path is "property value"` Returns users with the entity property value. For example,
 *   if user property `location` is set to value `{"office": {"country": "AU", "city": "Sydney"}}`, then it's possible
 *   to use `[location].office.city is "Sydney"` to match the user.
 *
 * The list of issues can be extended as needed, as in _(PROJ-1, PROJ-2, ... PROJ-n)_. Statements can be combined using
 * the `AND` and `OR` operators to form more complex queries. For example:
 *
 * `is assignee of PROJ AND [propertyKey].entity.property.path is "property value"`
 */
export function findUsersByQuery(
  client: Client,
  parameters: FindUsersByQuery,
  options?: RequestOptions,
): PageRequest<Page<DashboardUser>, 'values'> {
  return requestPages({
    method: 'findUsersByQuery',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<DashboardUser>> = {
        url: '/rest/api/3/user/search/query',
        method: 'GET',
        searchParams: {
          query: parameters.query,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageUserSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Finds users with a structured query and returns a
 * [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of user keys.
 *
 * This operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and
 * then returns only the users from that range that match the structured query. This means the operation usually returns
 * fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * The query statements are:
 *
 * - `is assignee of PROJ` Returns the users that are assignees of at least one issue in project _PROJ_.
 * - `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues _PROJ-1_ or _PROJ-2_.
 * - `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues _PROJ-1_ or _PROJ-2_.
 * - `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues _PROJ-1_ or _PROJ-2_.
 * - `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues _PROJ-1_ or _PROJ-2_.
 * - `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues _PROJ-1_ or _PROJ-2_.
 * - `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues _PROJ-1_ or _PROJ-2_.
 * - `[propertyKey].entity.property.path is "property value"` Returns users with the entity property value. For example,
 *   if user property `location` is set to value `{"office": {"country": "AU", "city": "Sydney"}}`, then it's possible
 *   to use `[location].office.city is "Sydney"` to match the user.
 *
 * The list of issues can be extended as needed, as in _(PROJ-1, PROJ-2, ... PROJ-n)_. Statements can be combined using
 * the `AND` and `OR` operators to form more complex queries. For example:
 *
 * `is assignee of PROJ AND [propertyKey].entity.property.path is "property value"`
 */
export function findUserKeysByQuery(
  client: Client,
  parameters: FindUserKeysByQuery,
  options?: RequestOptions,
): PageRequest<Page<UserKey>, 'values'> {
  return requestPages({
    method: 'findUserKeysByQuery',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<UserKey>> = {
        url: '/rest/api/3/user/search/query/key',
        method: 'GET',
        searchParams: {
          query: parameters.query,
          startAt: parameters.startAt,
          maxResult: parameters.maxResult,
        },
        schema: PageUserKeySchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a list of users who fulfill these criteria:
 *
 * - Their user attributes match a search string.
 * - They have permission to browse issues.
 *
 * Use this resource to find users who can browse:
 *
 * - An issue, by providing the `issueKey`.
 * - Any issue in a project, by providing the `projectKey`.
 *
 * This operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and
 * then returns only the users from that range that match the search string and have permission to browse issues. This
 * means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the
 * search string and have permission to browse issues, use [Get all
 * users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-rest-api-3-users-search-get)
 * and filter the records in your code.
 *
 * Privacy controls are applied to the response based on the users' preferences. This could mean, for example, that the
 * user's email address is hidden. See the [Profile visibility
 * overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users
 * without the required permission return empty search results.
 */
export function findUsersWithBrowsePermission(
  client: Client,
  parameters?: FindUsersWithBrowsePermission,
  options?: RequestOptions,
): PageRequest<DashboardUser[]> {
  return requestPages({
    method: 'findUsersWithBrowsePermission',
    initial: parameters,
    key: null,
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DashboardUser[]> = {
        url: '/rest/api/3/user/viewissue/search',
        method: 'GET',
        searchParams: {
          query: parameters?.query,
          accountId: parameters?.accountId,
          issueKey: parameters?.issueKey,
          projectKey: parameters?.projectKey,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
        },
        schema: z.array(DashboardUserSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

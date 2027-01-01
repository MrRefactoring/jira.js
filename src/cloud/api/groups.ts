import { type PageRequest, requestPages } from '#/core/pageRequest';
import { GroupSchema, type Group } from '../models/group';
import { PageGroupDetailsSchema } from '../models/pageGroupDetails';
import type { Page } from '../models/page';
import type { GroupDetails } from '../models/groupDetails';
import { PageUserDetailsSchema } from '../models/pageUserDetails';
import type { UserDetails } from '../models/userDetails';
import { FoundGroupsSchema, type FoundGroups } from '../models/foundGroups';
import type { CreateGroup } from '../parameters/createGroup';
import type { RemoveGroup } from '../parameters/removeGroup';
import type { BulkGetGroups } from '../parameters/bulkGetGroups';
import type { GetUsersFromGroup } from '../parameters/getUsersFromGroup';
import type { AddUserToGroup } from '../parameters/addUserToGroup';
import type { RemoveUserFromGroup } from '../parameters/removeUserFromGroup';
import type { FindGroups } from '../parameters/findGroups';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Creates a group.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Site
 * administration (that is, member of the _site-admin_ [group](https://confluence.atlassian.com/x/24xjL)).
 */
export async function createGroup(client: Client, parameters: CreateGroup, options?: RequestOptions): Promise<Group> {
  const config: SendRequestOptions<Group> = {
    url: '/rest/api/3/group',
    method: 'POST',
    body: {
      name: parameters.name,
    },
    schema: GroupSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a group.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Site
 * administration (that is, member of the _site-admin_ strategic [group](https://confluence.atlassian.com/x/24xjL)).
 */
export async function removeGroup(client: Client, parameters: RemoveGroup, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/group',
    method: 'DELETE',
    searchParams: {
      groupname: parameters.groupname,
      groupId: parameters.groupId,
      swapGroup: parameters.swapGroup,
      swapGroupId: parameters.swapGroupId,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of groups.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function bulkGetGroups(
  client: Client,
  parameters?: BulkGetGroups,
  options?: RequestOptions,
): PageRequest<Page<GroupDetails>, 'values'> {
  return requestPages({
    method: 'bulkGetGroups',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<GroupDetails>> = {
        url: '/rest/api/3/group/bulk',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          groupId: parameters?.groupId,
          groupName: parameters?.groupName,
          accessType: parameters?.accessType,
          applicationKey: parameters?.applicationKey,
        },
        schema: PageGroupDetailsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of all users
 * in a group.
 *
 * Note that users are ordered by username, however the username is not returned in the results due to privacy reasons.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** either of:
 *
 * - _Browse users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getUsersFromGroup(
  client: Client,
  parameters?: GetUsersFromGroup,
  options?: RequestOptions,
): PageRequest<Page<UserDetails>, 'values'> {
  return requestPages({
    method: 'getUsersFromGroup',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<UserDetails>> = {
        url: '/rest/api/3/group/member',
        method: 'GET',
        searchParams: {
          groupname: parameters?.groupname,
          groupId: parameters?.groupId,
          includeInactiveUsers: parameters?.includeInactiveUsers,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
        },
        schema: PageUserDetailsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Adds a user to a group.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Site
 * administration (that is, member of the _site-admin_ [group](https://confluence.atlassian.com/x/24xjL)).
 */
export async function addUserToGroup(
  client: Client,
  parameters: AddUserToGroup,
  options?: RequestOptions,
): Promise<Group> {
  const config: SendRequestOptions<Group> = {
    url: '/rest/api/3/group/user',
    method: 'POST',
    searchParams: {
      groupname: parameters.groupname,
      groupId: parameters.groupId,
    },
    body: {
      accountId: parameters.accountId,
    },
    schema: GroupSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes a user from a group.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Site
 * administration (that is, member of the _site-admin_ [group](https://confluence.atlassian.com/x/24xjL)).
 */
export async function removeUserFromGroup(
  client: Client,
  parameters: RemoveUserFromGroup,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/group/user',
    method: 'DELETE',
    searchParams: {
      groupname: parameters.groupname,
      groupId: parameters.groupId,
      accountId: parameters.accountId,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a list of groups whose names contain a query string. A list of group names can be provided to exclude groups
 * from the results.
 *
 * The primary use case for this resource is to populate a group picker suggestions list. To this end, the returned
 * object includes the `html` field where the matched query term is highlighted in the group name with the HTML strong
 * tag. Also, the groups list is wrapped in a response object that contains a header for use in the picker, specifically
 * _Showing X of Y matching groups_.
 *
 * The list returns with the groups sorted. If no groups match the list criteria, an empty list is returned.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * projects_ [project permission](https://confluence.atlassian.com/x/yodKLg). Anonymous calls and calls by users without
 * the required permission return an empty list.
 *
 * _Browse users and groups_ [global permission](https://confluence.atlassian.com/x/x4dKLg). Without this permission,
 * calls where query is not an exact match to an existing group will return an empty list.
 */
export function findGroups(
  client: Client,
  parameters?: FindGroups,
  options?: RequestOptions,
): PageRequest<FoundGroups, 'groups'> {
  return requestPages({
    method: 'findGroups',
    initial: parameters,
    key: 'groups',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<FoundGroups> = {
        url: '/rest/api/3/groups/picker',
        method: 'GET',
        searchParams: {
          query: parameters?.query,
          exclude: parameters?.exclude,
          excludeId: parameters?.excludeId,
          maxResults: parameters?.maxResults,
          caseInsensitive: parameters?.caseInsensitive,
        },
        schema: FoundGroupsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

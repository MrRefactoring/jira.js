import { requestPages } from '#/core/pageRequest';
import { UsersAndGroupsSchema, type UsersAndGroups } from '../models/usersAndGroups';
import type { FindUsersAndGroups } from '../parameters/findUsersAndGroups';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns a list of users and groups matching query with highlighting */
export async function findUsersAndGroups(
  client: Client,
  parameters: FindUsersAndGroups,
  options?: RequestOptions,
): Promise<UsersAndGroups> {
  const config: SendRequestOptions<UsersAndGroups> = {
    url: '/rest/api/2/groupuserpicker',
    method: 'GET',
    searchParams: {
      issueTypeId: parameters.issueTypeId,
      maxResults: parameters.maxResults,
      query: parameters.query,
      showAvatar: parameters.showAvatar,
      projectId: parameters.projectId,
      fieldId: parameters.fieldId,
    },
    schema: UsersAndGroupsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export function findPickerUsers(client: Client, parameters: FindUsersAndGroups, options?: RequestOptions) {
  return requestPages(
    'findPickerUsers',
    parameters,
    null,
    'single',
    async input => {
      const result = await findUsersAndGroups(client, input, options);

      return result.users?.users ?? [];
    },
    options?.signal,
  );
}

export function findPickerGroups(client: Client, parameters: FindUsersAndGroups, options?: RequestOptions) {
  return requestPages(
    'findPickerGroups',
    parameters,
    null,
    'single',
    async input => {
      const result = await findUsersAndGroups(client, input, options);

      return result.groups?.groups ?? [];
    },
    options?.signal,
  );
}

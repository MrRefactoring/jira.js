import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PropertyKeysSchema, type PropertyKeys } from '../models/propertyKeys';
import { EntityPropertySchema, type EntityProperty } from '../models/entityProperty';
import type { GetWorklogPropertyKeys } from '../parameters/getWorklogPropertyKeys';
import type { GetWorklogProperty } from '../parameters/getWorklogProperty';
import type { SetWorklogProperty } from '../parameters/setWorklogProperty';
import type { DeleteWorklogProperty } from '../parameters/deleteWorklogProperty';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the keys of all properties for a worklog.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.
 */
export function getWorklogPropertyKeys(
  client: Client,
  parameters: GetWorklogPropertyKeys,
  options?: RequestOptions,
): PageRequest<PropertyKeys, 'keys'> {
  return requestPages({
    method: 'getWorklogPropertyKeys',
    initial: parameters,
    key: 'keys',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PropertyKeys> = {
        url: `/rest/api/3/issue/${parameters.issueIdOrKey}/worklog/${parameters.worklogId}/properties`,
        method: 'GET',
        schema: PropertyKeysSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the value of a worklog property.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.
 */
export async function getWorklogProperty(
  client: Client,
  parameters: GetWorklogProperty,
  options?: RequestOptions,
): Promise<EntityProperty> {
  const config: SendRequestOptions<EntityProperty> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/worklog/${parameters.worklogId}/properties/${parameters.propertyKey}`,
    method: 'GET',
    schema: EntityPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the value of a worklog property. Use this operation to store custom data against the worklog.
 *
 * The value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum
 * length is 32768 characters.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - _Edit all worklogs_[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any worklog or _Edit
 *   own worklogs_ to update worklogs created by the user.
 * - If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.
 */
export async function setWorklogProperty(
  client: Client,
  parameters: SetWorklogProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/worklog/${parameters.worklogId}/properties/${parameters.propertyKey}`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a worklog property.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.
 */
export async function deleteWorklogProperty(
  client: Client,
  parameters: DeleteWorklogProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/worklog/${parameters.worklogId}/properties/${parameters.propertyKey}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

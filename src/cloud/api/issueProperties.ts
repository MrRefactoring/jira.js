import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PropertyKeysSchema, type PropertyKeys } from '../models/propertyKeys';
import { EntityPropertySchema, type EntityProperty } from '../models/entityProperty';
import type { BulkSetIssuesPropertiesList } from '../parameters/bulkSetIssuesPropertiesList';
import type { BulkSetIssuePropertiesByIssue } from '../parameters/bulkSetIssuePropertiesByIssue';
import type { BulkSetIssueProperty } from '../parameters/bulkSetIssueProperty';
import type { BulkDeleteIssueProperty } from '../parameters/bulkDeleteIssueProperty';
import type { GetIssuePropertyKeys } from '../parameters/getIssuePropertyKeys';
import type { GetIssueProperty } from '../parameters/getIssueProperty';
import type { SetIssueProperty } from '../parameters/setIssueProperty';
import type { DeleteIssueProperty } from '../parameters/deleteIssueProperty';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Sets or updates a list of entity property values on issues. A list of up to 10 entity properties can be specified
 * along with up to 10,000 issues on which to set or update that list of entity properties.
 *
 * The value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON. The maximum
 * length of single issue property value is 32768 characters. This operation can be accessed anonymously.
 *
 * This operation is:
 *
 * - Transactional, either all properties are updated in all eligible issues or, when errors occur, no properties are
 *   updated.
 * - [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the `location` link
 *   in the response to determine the status of the task and use [Get
 *   task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get)
 *   to obtain subsequent updates.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Edit issues_ [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project
 *   containing the issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function bulkSetIssuesPropertiesList(
  client: Client,
  parameters: BulkSetIssuesPropertiesList,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/issue/properties',
    method: 'POST',
    body: {
      entitiesIds: parameters.entitiesIds,
      properties: parameters.properties,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets or updates entity property values on issues. Up to 10 entity properties can be specified for each issue and up
 * to 100 issues included in the request.
 *
 * The value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON.
 *
 * This operation is:
 *
 * - [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the `location` link
 *   in the response to determine the status of the task and use [Get
 *   task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get)
 *   to obtain subsequent updates.
 * - Non-transactional. Updating some entities may fail. Such information will available in the task result.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Edit issues_ [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project
 *   containing the issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function bulkSetIssuePropertiesByIssue(
  client: Client,
  parameters: BulkSetIssuePropertiesByIssue,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/issue/properties/multi',
    method: 'POST',
    body: {
      issues: parameters.issues,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets a property value on multiple issues.
 *
 * The value set can be a constant or determined by a [Jira
 * expression](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/). Expressions must be computable
 * with constant complexity when applied to a set of issues. Expressions must also comply with the
 * [restrictions](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#restrictions) that apply to all
 * Jira expressions.
 *
 * The issues to be updated can be specified by a filter.
 *
 * The filter identifies issues eligible for update using these criteria:
 *
 * - `entityIds` Only issues from this list are eligible.
 * - `currentValue` Only issues with the property set to this value are eligible.
 * - `hasProperty`:
 *
 *   - If _true_, only issues with the property are eligible.
 *   - If _false_, only issues without the property are eligible.
 *
 * If more than one criteria is specified, they are joined with the logical _AND_: only issues that satisfy all criteria
 * are eligible.
 *
 * If an invalid combination of criteria is provided, an error is returned. For example, specifying a `currentValue` and
 * `hasProperty` as _false_ would not match any issues (because without the property the property cannot have a value).
 *
 * The filter is optional. Without the filter all the issues visible to the user and where the user has the EDIT_ISSUES
 * permission for the issue are considered eligible.
 *
 * This operation is:
 *
 * - Transactional, either all eligible issues are updated or, when errors occur, none are updated.
 * - [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the `location` link
 *   in the response to determine the status of the task and use [Get
 *   task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get)
 *   to obtain subsequent updates.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for each project containing issues.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - _Edit issues_ [project permission](https://confluence.atlassian.com/x/yodKLg) for each issue.
 */
export async function bulkSetIssueProperty(
  client: Client,
  parameters: BulkSetIssueProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/properties/${parameters.propertyKey}`,
    method: 'PUT',
    body: {
      expression: parameters.expression,
      filter: parameters.filter,
      value: parameters.value,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a property value from multiple issues. The issues to be updated can be specified by filter criteria.
 *
 * The criteria the filter used to identify eligible issues are:
 *
 * - `entityIds` Only issues from this list are eligible.
 * - `currentValue` Only issues with the property set to this value are eligible.
 *
 * If both criteria is specified, they are joined with the logical _AND_: only issues that satisfy both criteria are
 * considered eligible.
 *
 * If no filter criteria are specified, all the issues visible to the user and where the user has the EDIT_ISSUES
 * permission for the issue are considered eligible.
 *
 * This operation is:
 *
 * - Transactional, either the property is deleted from all eligible issues or, when errors occur, no properties are
 *   deleted.
 * - [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the `location` link
 *   in the response to determine the status of the task and use [Get
 *   task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get)
 *   to obtain subsequent updates.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [ project permission](https://confluence.atlassian.com/x/yodKLg) for each project containing
 *   issues.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - _Edit issues_ [project permission](https://confluence.atlassian.com/x/yodKLg) for each issue.
 */
export async function bulkDeleteIssueProperty(
  client: Client,
  parameters: BulkDeleteIssueProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/properties/${parameters.propertyKey}`,
    method: 'DELETE',
    body: {
      currentValue: parameters.currentValue,
      entityIds: parameters.entityIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the URLs and keys of an issue's properties.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Property
 * details are only returned where the user has:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export function getIssuePropertyKeys(
  client: Client,
  parameters: GetIssuePropertyKeys,
  options?: RequestOptions,
): PageRequest<PropertyKeys, 'keys'> {
  return requestPages({
    method: 'getIssuePropertyKeys',
    initial: parameters,
    key: 'keys',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PropertyKeys> = {
        url: `/rest/api/3/issue/${parameters.issueIdOrKey}/properties`,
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
 * Returns the key and value of an issue's property.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function getIssueProperty(
  client: Client,
  parameters: GetIssueProperty,
  options?: RequestOptions,
): Promise<EntityProperty> {
  const config: SendRequestOptions<EntityProperty> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/properties/${parameters.propertyKey}`,
    method: 'GET',
    schema: EntityPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the value of an issue's property. Use this resource to store custom data against an issue.
 *
 * The value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum
 * length is 32768 characters.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Edit issues_ [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project
 *   containing the issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function setIssueProperty(
  client: Client,
  parameters: SetIssueProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/properties/${parameters.propertyKey}`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes an issue's property.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Edit issues_ [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project
 *   containing the issue.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function deleteIssueProperty(
  client: Client,
  parameters: DeleteIssueProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/properties/${parameters.propertyKey}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

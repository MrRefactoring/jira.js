import { type PageRequest, requestPages } from '#/core/pageRequest';
import { SecuritySchemesSchema, type SecuritySchemes } from '../models/securitySchemes';
import { SecuritySchemeIdSchema, type SecuritySchemeId } from '../models/securitySchemeId';
import { PageSecurityLevelSchema } from '../models/pageSecurityLevel';
import type { Page } from '../models/page';
import type { SecurityLevel } from '../models/securityLevel';
import { PageSecurityLevelMemberSchema } from '../models/pageSecurityLevelMember';
import type { SecurityLevelMember } from '../models/securityLevelMember';
import { PageIssueSecuritySchemeToProjectMappingSchema } from '../models/pageIssueSecuritySchemeToProjectMapping';
import type { IssueSecuritySchemeToProjectMapping } from '../models/issueSecuritySchemeToProjectMapping';
import { TaskProgressObjectSchema, type TaskProgressObject } from '../models/taskProgressObject';
import { PageSecuritySchemeWithProjectsSchema } from '../models/pageSecuritySchemeWithProjects';
import type { SecuritySchemeWithProjects } from '../models/securitySchemeWithProjects';
import { SecuritySchemeSchema, type SecurityScheme } from '../models/securityScheme';
import type { CreateIssueSecurityScheme } from '../parameters/createIssueSecurityScheme';
import type { GetSecurityLevels } from '../parameters/getSecurityLevels';
import type { SetDefaultSecurityLevels } from '../parameters/setDefaultSecurityLevels';
import type { GetSecurityLevelMembers } from '../parameters/getSecurityLevelMembers';
import type { SearchProjectsUsingSecuritySchemes } from '../parameters/searchProjectsUsingSecuritySchemes';
import type { AssignSecuritySchemeToProject } from '../parameters/assignSecuritySchemeToProject';
import type { SearchSecuritySchemes } from '../parameters/searchSecuritySchemes';
import type { GetIssueSecurityScheme } from '../parameters/getIssueSecurityScheme';
import type { UpdateIssueSecurityScheme } from '../parameters/updateIssueSecurityScheme';
import type { DeleteIssueSecurityScheme } from '../parameters/deleteIssueSecurityScheme';
import type { AddSecurityLevel } from '../parameters/addSecurityLevel';
import type { UpdateSecurityLevel } from '../parameters/updateSecurityLevel';
import type { RemoveSecurityLevel } from '../parameters/removeSecurityLevel';
import type { AddSecurityLevelMembers } from '../parameters/addSecurityLevelMembers';
import type { RemoveMemberFromSecurityLevel } from '../parameters/removeMemberFromSecurityLevel';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns all [issue security schemes](https://confluence.atlassian.com/x/J4lKLg).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getIssueSecuritySchemes(
  client: Client,
  options?: RequestOptions,
): PageRequest<SecuritySchemes, 'issueSecuritySchemes'> {
  return requestPages({
    method: 'getIssueSecuritySchemes',
    initial: undefined,
    key: 'issueSecuritySchemes',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<SecuritySchemes> = {
        url: '/rest/api/3/issuesecurityschemes',
        method: 'GET',
        schema: SecuritySchemesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a security scheme with security scheme levels and levels' members. You can create up to 100 security scheme
 * levels and security scheme levels' members per request.
 *
 * For `groupCF` members, use Group Picker (single group) or Group Picker (multiple groups) custom fields. Requests
 * referencing custom field types deprecated for group grants return `400 Bad Request`. See [Group custom field
 * grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#group-custom-field-grants)
 * for the deprecated field types.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function createIssueSecurityScheme(
  client: Client,
  parameters: CreateIssueSecurityScheme,
  options?: RequestOptions,
): Promise<SecuritySchemeId> {
  const config: SendRequestOptions<SecuritySchemeId> = {
    url: '/rest/api/3/issuesecurityschemes',
    method: 'POST',
    body: {
      description: parameters.description,
      levels: parameters.levels,
      name: parameters.name,
    },
    schema: SecuritySchemeIdSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of issue
 * security levels.
 *
 * Only issue security levels in the context of classic projects are returned.
 *
 * Filtering using IDs is inclusive: if you specify both security scheme IDs and level IDs, the result will include both
 * specified issue security levels and all issue security levels from the specified schemes.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getSecurityLevels(
  client: Client,
  parameters?: GetSecurityLevels,
  options?: RequestOptions,
): PageRequest<Page<SecurityLevel>, 'values'> {
  return requestPages({
    method: 'getSecurityLevels',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<SecurityLevel>> = {
        url: '/rest/api/3/issuesecurityschemes/level',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          id: parameters?.id,
          schemeId: parameters?.schemeId,
          onlyDefault: parameters?.onlyDefault,
        },
        schema: PageSecurityLevelSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Sets default issue security levels for schemes.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function setDefaultSecurityLevels(
  client: Client,
  parameters: SetDefaultSecurityLevels,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/issuesecurityschemes/level/default',
    method: 'PUT',
    body: {
      defaultValues: parameters.defaultValues,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of issue
 * security level members.
 *
 * Only issue security level members in the context of classic projects are returned.
 *
 * Filtering using parameters is inclusive: if you specify both security scheme IDs and level IDs, the result will
 * include all issue security level members from the specified schemes and levels.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getSecurityLevelMembers(
  client: Client,
  parameters?: GetSecurityLevelMembers,
  options?: RequestOptions,
): PageRequest<Page<SecurityLevelMember>, 'values'> {
  return requestPages({
    method: 'getSecurityLevelMembers',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<SecurityLevelMember>> = {
        url: '/rest/api/3/issuesecurityschemes/level/member',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          id: parameters?.id,
          schemeId: parameters?.schemeId,
          levelId: parameters?.levelId,
          expand: parameters?.expand,
        },
        schema: PageSecurityLevelMemberSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) mapping of
 * projects that are using security schemes. You can provide either one or multiple security scheme IDs or project IDs
 * to filter by. If you don't provide any, this will return a list of all mappings. Only issue security schemes in the
 * context of classic projects are supported.
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function searchProjectsUsingSecuritySchemes(
  client: Client,
  parameters?: SearchProjectsUsingSecuritySchemes,
  options?: RequestOptions,
): PageRequest<Page<IssueSecuritySchemeToProjectMapping>, 'values'> {
  return requestPages({
    method: 'searchProjectsUsingSecuritySchemes',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<IssueSecuritySchemeToProjectMapping>> = {
        url: '/rest/api/3/issuesecurityschemes/project',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          issueSecuritySchemeId: parameters?.issueSecuritySchemeId,
          projectId: parameters?.projectId,
        },
        schema: PageIssueSecuritySchemeToProjectMappingSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Associates an issue security scheme with a project and remaps security levels of issues to the new levels, if
 * provided.
 *
 * This operation is [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the
 * `location` link in the response to determine the status of the task and use [Get
 * task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get) to
 * obtain subsequent updates.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function assignSecuritySchemeToProject(
  client: Client,
  parameters: AssignSecuritySchemeToProject,
  options?: RequestOptions,
): Promise<TaskProgressObject> {
  const config: SendRequestOptions<TaskProgressObject> = {
    url: '/rest/api/3/issuesecurityschemes/project',
    method: 'PUT',
    body: {
      oldToNewSecurityLevelMappings: parameters.oldToNewSecurityLevelMappings,
      projectId: parameters.projectId,
      schemeId: parameters.schemeId,
    },
    schema: TaskProgressObjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of issue
 * security schemes.\
 * If you specify the project ID parameter, the result will contain issue security schemes and related project IDs you
 * filter by. Use [Get projects using issue security
 * schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-security-schemes/#api-rest-api-3-issuesecurityschemes-project-get)
 * to obtain all projects related to scheme.
 *
 * Only issue security schemes in the context of classic projects are returned.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function searchSecuritySchemes(
  client: Client,
  parameters?: SearchSecuritySchemes,
  options?: RequestOptions,
): PageRequest<Page<SecuritySchemeWithProjects>, 'values'> {
  return requestPages({
    method: 'searchSecuritySchemes',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<SecuritySchemeWithProjects>> = {
        url: '/rest/api/3/issuesecurityschemes/search',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          id: parameters?.id,
          projectId: parameters?.projectId,
        },
        schema: PageSecuritySchemeWithProjectsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns an issue security scheme along with its security levels.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 * - _Administer Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for a project that uses the
 *   requested issue security scheme.
 */
export async function getIssueSecurityScheme(
  client: Client,
  parameters: GetIssueSecurityScheme,
  options?: RequestOptions,
): Promise<SecurityScheme> {
  const config: SendRequestOptions<SecurityScheme> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.id}`,
    method: 'GET',
    schema: SecuritySchemeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates the issue security scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateIssueSecurityScheme(
  client: Client,
  parameters: UpdateIssueSecurityScheme,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.id}`,
    method: 'PUT',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes an issue security scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function deleteIssueSecurityScheme(
  client: Client,
  parameters: DeleteIssueSecurityScheme,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.schemeId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Adds levels and levels' members to the issue security scheme. You can add up to 100 levels per request.
 *
 * For `groupCF` members, use Group Picker (single group) or Group Picker (multiple groups) custom fields. Requests
 * referencing custom field types deprecated for group grants return `400 Bad Request`. See [Group custom field
 * grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#group-custom-field-grants)
 * for the deprecated field types.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function addSecurityLevel(
  client: Client,
  parameters: AddSecurityLevel,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.schemeId}/level`,
    method: 'PUT',
    body: {
      levels: parameters.levels,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates the issue security level.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateSecurityLevel(
  client: Client,
  parameters: UpdateSecurityLevel,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.schemeId}/level/${parameters.levelId}`,
    method: 'PUT',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes an issue security level.
 *
 * This operation is [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the
 * `location` link in the response to determine the status of the task and use [Get
 * task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get) to
 * obtain subsequent updates.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function removeSecurityLevel(
  client: Client,
  parameters: RemoveSecurityLevel,
  options?: RequestOptions,
): Promise<TaskProgressObject> {
  const config: SendRequestOptions<TaskProgressObject> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.schemeId}/level/${parameters.levelId}`,
    method: 'DELETE',
    searchParams: {
      replaceWith: parameters.replaceWith,
    },
    schema: TaskProgressObjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Adds members to the issue security level. You can add up to 100 members per request.
 *
 * For a `groupCF` member, use a Group Picker (single group) or Group Picker (multiple groups) custom field. Requests
 * referencing a custom field type deprecated for group grants return `400 Bad Request`. See [Group custom field
 * grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#group-custom-field-grants)
 * for the deprecated field types. This validation does not remove existing members or prevent their retrieval or
 * removal.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function addSecurityLevelMembers(
  client: Client,
  parameters: AddSecurityLevelMembers,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.schemeId}/level/${parameters.levelId}/member`,
    method: 'PUT',
    body: {
      members: parameters.members,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes an issue security level member from an issue security scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function removeMemberFromSecurityLevel(
  client: Client,
  parameters: RemoveMemberFromSecurityLevel,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issuesecurityschemes/${parameters.schemeId}/level/${parameters.levelId}/member/${parameters.memberId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

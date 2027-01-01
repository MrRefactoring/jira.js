import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageCustomFieldContextSchema } from '../models/pageCustomFieldContext';
import type { Page } from '../models/page';
import type { CustomFieldContext } from '../models/customFieldContext';
import { CreateCustomFieldContextSchema, type CreateCustomFieldContext } from '../models/createCustomFieldContext';
import { PageContextDefaultValuesSchema } from '../models/pageContextDefaultValues';
import type { ContextDefaultValues } from '../models/contextDefaultValues';
import { PageIssueTypeToContextMappingSchema } from '../models/pageIssueTypeToContextMapping';
import type { IssueTypeToContextMapping } from '../models/issueTypeToContextMapping';
import { PageContextForProjectAndIssueTypeSchema } from '../models/pageContextForProjectAndIssueType';
import type { ContextForProjectAndIssueType } from '../models/contextForProjectAndIssueType';
import { PageCustomFieldContextProjectMappingSchema } from '../models/pageCustomFieldContextProjectMapping';
import type { CustomFieldContextProjectMapping } from '../models/customFieldContextProjectMapping';
import type { GetContextsForField } from '../parameters/getContextsForField';
import type { CreateCustomFieldContext as CreateCustomFieldContextParameters } from '../parameters/createCustomFieldContext';
import type { GetContextDefaultValues } from '../parameters/getContextDefaultValues';
import type { SetContextDefaultValues } from '../parameters/setContextDefaultValues';
import type { GetIssueTypeMappingsForContexts } from '../parameters/getIssueTypeMappingsForContexts';
import type { GetCustomFieldContextsForProjectsAndIssueTypes } from '../parameters/getCustomFieldContextsForProjectsAndIssueTypes';
import type { GetProjectContextMapping } from '../parameters/getProjectContextMapping';
import type { UpdateCustomFieldContext } from '../parameters/updateCustomFieldContext';
import type { DeleteCustomFieldContext } from '../parameters/deleteCustomFieldContext';
import type { AddIssueTypesToContext } from '../parameters/addIssueTypesToContext';
import type { RemoveIssueTypesFromContext } from '../parameters/removeIssueTypesFromContext';
import type { AssignProjectsToCustomFieldContext } from '../parameters/assignProjectsToCustomFieldContext';
import type { RemoveCustomFieldContextFromProjects } from '../parameters/removeCustomFieldContextFromProjects';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of [
 * contexts](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html) for a custom
 * field. Contexts can be returned as follows:
 *
 * - With no other parameters set, all contexts.
 * - By defining `id` only, all contexts from the list of IDs.
 * - By defining `isAnyIssueType`, limit the list of contexts returned to either those that apply to all issue types
 *   (true) or those that apply to only a subset of issue types (false)
 * - By defining `isGlobalContext`, limit the list of contexts return to either those that apply to all projects (global
 *   contexts) (true) or those that apply to only a subset of projects (false).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg). _Edit Workflow_ [edit workflow
 * permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Edit-Workflows)
 */
export function getContextsForField(
  client: Client,
  parameters: GetContextsForField,
  options?: RequestOptions,
): PageRequest<Page<CustomFieldContext>, 'values'> {
  return requestPages({
    method: 'getContextsForField',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<CustomFieldContext>> = {
        url: `/rest/api/3/field/${parameters.fieldId}/context`,
        method: 'GET',
        searchParams: {
          isAnyIssueType: parameters.isAnyIssueType,
          isGlobalContext: parameters.isGlobalContext,
          contextId: parameters.contextId,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageCustomFieldContextSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a custom field context.
 *
 * If `projectIds` is empty, a global context is created. A global context is one that applies to all project. If
 * `issueTypeIds` is empty, the context applies to all issue types.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createCustomFieldContext(
  client: Client,
  parameters: CreateCustomFieldContextParameters,
  options?: RequestOptions,
): Promise<CreateCustomFieldContext> {
  const config: SendRequestOptions<CreateCustomFieldContext> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context`,
    method: 'POST',
    body: {
      description: parameters.description,
      id: parameters.id,
      issueTypeIds: parameters.issueTypeIds,
      name: parameters.name,
      projectIds: parameters.projectIds,
    },
    schema: CreateCustomFieldContextSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a paginated list of default values grouped by custom field context.
 *
 * Each context includes its base default with `isAnyIssueType=true`, even in a restricted context or when unset
 * (`value: null`). Additional entries are explicitly stored issue-type overrides. Inherited defaults are not
 * duplicated. Pagination is by context. Filtering by `issueTypeId` limits only the returned overrides; each returned
 * context still includes its base default, even when none of its overrides match the filter.
 *
 * The value object on each entry is the same polymorphic `CustomFieldContextDefaultValueBean` exposed by the deprecated
 * `GET /defaultValue` endpoint - its concrete subtype depends on the custom field's type (see the list of supported
 * types on that endpoint). The response omits the picker settings `versionOrder` and `userFilter`.
 *
 * Only tenants enrolled in the early access program (EAP) can access this resource. See the [EAP
 * announcement](https://ecosystem.atlassian.net/browse/CHANGE-3082) for details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * Jira returns HTTP 403 if the caller lacks the required permissions or the feature is unavailable for the tenant.
 *
 * @experimental
 */
export function getContextDefaultValues(
  client: Client,
  parameters: GetContextDefaultValues,
  options?: RequestOptions,
): PageRequest<Page<ContextDefaultValues>, 'values'> {
  return requestPages({
    method: 'getContextDefaultValues',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ContextDefaultValues>> = {
        url: `/rest/api/3/field/${parameters.fieldId}/context/defaultValues`,
        method: 'GET',
        searchParams: {
          contextId: parameters.contextId,
          issueTypeId: parameters.issueTypeId,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageContextDefaultValuesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Updates default values for individual issue types in custom field contexts.
 *
 * Only tenants enrolled in the early access program (EAP) can access this resource. See the [EAP
 * announcement](https://ecosystem.atlassian.net/browse/CHANGE-3082) for details.
 *
 * Each entry targets either one issue type through `issueTypeId`, or the catch-all configuration through
 * `isAnyIssueType=true`. Null clears the base default. The value may omit `versionOrder` and `userFilter` or supply
 * null. A non-null setting rejects the entire request with HTTP 400. Each context group requires defaultValues. In
 * merge mode (the default), omitted defaults are preserved. In replace mode, omitted defaults are cleared and
 * removeOverride is invalid. Each scope may appear only once. The operation defaults to `set`, which requires a value.
 * `operation="removeOverride"` requires issueTypeId and allows the value property to be omitted or null. The contextId
 * belongs on the context group; setting contextId inside the value object is invalid.
 *
 * @experimental
 */
export async function setContextDefaultValues(
  client: Client,
  parameters: SetContextDefaultValues,
  options?: RequestOptions,
): Promise<void> {
  if ('defaultValues' in parameters || !Array.isArray(parameters.contexts)) {
    throw new TypeError(
      'setContextDefaultValues requires a contexts array. Move defaultValues into each context with its contextId.',
    );
  }
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context/defaultValues`,
    method: 'PUT',
    body: {
      contexts: parameters.contexts,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of context
 * to issue type mappings for a custom field. Mappings are returned for all contexts or a list of contexts. Mappings are
 * ordered first by context ID and then by issue type ID.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getIssueTypeMappingsForContexts(
  client: Client,
  parameters: GetIssueTypeMappingsForContexts,
  options?: RequestOptions,
): PageRequest<Page<IssueTypeToContextMapping>, 'values'> {
  return requestPages({
    method: 'getIssueTypeMappingsForContexts',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<IssueTypeToContextMapping>> = {
        url: `/rest/api/3/field/${parameters.fieldId}/context/issuetypemapping`,
        method: 'GET',
        searchParams: {
          contextId: parameters.contextId,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageIssueTypeToContextMappingSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of project
 * and issue type mappings and, for each mapping, the ID of a [custom field
 * context](https://confluence.atlassian.com/x/k44fOw) that applies to the project and issue type.
 *
 * If there is no custom field context assigned to the project then, if present, the custom field context that applies
 * to all projects is returned if it also applies to the issue type or all issue types. If a custom field context is not
 * found, the returned custom field context ID is `null`.
 *
 * Duplicate project and issue type mappings cannot be provided in the request.
 *
 * The order of the returned values is the same as provided in the request.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getCustomFieldContextsForProjectsAndIssueTypes(
  client: Client,
  parameters: GetCustomFieldContextsForProjectsAndIssueTypes,
  options?: RequestOptions,
): PageRequest<Page<ContextForProjectAndIssueType>, 'values'> {
  return requestPages({
    method: 'getCustomFieldContextsForProjectsAndIssueTypes',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ContextForProjectAndIssueType>> = {
        url: `/rest/api/3/field/${parameters.fieldId}/context/mapping`,
        method: 'POST',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        body: {
          mappings: parameters.mappings,
        },
        schema: PageContextForProjectAndIssueTypeSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of context
 * to project mappings for a custom field. The result can be filtered by `contextId`. Otherwise, all mappings are
 * returned. Invalid IDs are ignored.
 *
 * **Note:** Jira is adding support for multiple field contexts per project. On sites where this is enabled, a custom
 * field can have more than one context associated with the same project, so this operation can return several mappings
 * that share the same `projectId`, each with a different `contextId`. Do not assume that a project appears at most once
 * in the response. See [CHANGE-3082](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3082) for
 * more details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getProjectContextMapping(
  client: Client,
  parameters: GetProjectContextMapping,
  options?: RequestOptions,
): PageRequest<Page<CustomFieldContextProjectMapping>, 'values'> {
  return requestPages({
    method: 'getProjectContextMapping',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<CustomFieldContextProjectMapping>> = {
        url: `/rest/api/3/field/${parameters.fieldId}/context/projectmapping`,
        method: 'GET',
        searchParams: {
          contextId: parameters.contextId,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageCustomFieldContextProjectMappingSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Updates a [ custom field
 * context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function updateCustomFieldContext(
  client: Client,
  parameters: UpdateCustomFieldContext,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context/${parameters.contextId}`,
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
 * Deletes a [ custom field
 * context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).
 *
 * This API will not allow removing the global context from April 2026. Instead, an HTTP 400 response will be returned.
 * See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deleteCustomFieldContext(
  client: Client,
  parameters: DeleteCustomFieldContext,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context/${parameters.contextId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Adds issue types to a custom field context, appending the issue types to the issue types list.
 *
 * A custom field context without any issue types applies to all issue types. Adding issue types replaces the
 * any-issue-type mapping unless `isAnyIssueType` is true. Specific IDs and `isAnyIssueType=true` are mutually
 * exclusive.
 *
 * If any of the issue types exists in the custom field context, the operation fails and no issue types are added.
 * Requesting `isAnyIssueType=true` when the context already applies to all issue types also returns HTTP 400.
 *
 * This API will not allow adding issue types to the global context from April 2026. Instead, an HTTP 400 response will
 * be returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function addIssueTypesToContext(
  client: Client,
  parameters: AddIssueTypesToContext,
  options?: RequestOptions,
): Promise<void> {
  if ('defaultValue' in parameters && parameters.defaultValue !== undefined) {
    throw new TypeError(
      'addIssueTypesToContext no longer accepts defaultValue. Call setContextDefaultValues separately.',
    );
  }
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context/${parameters.contextId}/issuetype`,
    method: 'PUT',
    body: {
      isAnyIssueType: parameters.isAnyIssueType,
      issueTypeIds: parameters.issueTypeIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes issue types from a custom field context.
 *
 * A custom field context without any issue types applies to all issue types.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function removeIssueTypesFromContext(
  client: Client,
  parameters: RemoveIssueTypesFromContext,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context/${parameters.contextId}/issuetype/remove`,
    method: 'POST',
    body: {
      issueTypeIds: parameters.issueTypeIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Assigns a custom field context to projects.
 *
 * If any project in the request is assigned to any context of the custom field, the operation fails.
 *
 * This API will not allow adding projects to the global context from April 2026. Instead, an HTTP 400 response will be
 * returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function assignProjectsToCustomFieldContext(
  client: Client,
  parameters: AssignProjectsToCustomFieldContext,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context/${parameters.contextId}/project`,
    method: 'PUT',
    body: {
      projectIds: parameters.projectIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes a custom field context from projects.
 *
 * A custom field context without any projects applies to all projects. Removing all projects from a custom field
 * context would result in it applying to all projects.
 *
 * If any project in the request is not assigned to the context, or the operation would result in two global contexts
 * for the field, the operation fails.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function removeCustomFieldContextFromProjects(
  client: Client,
  parameters: RemoveCustomFieldContextFromProjects,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}/context/${parameters.contextId}/project/remove`,
    method: 'POST',
    body: {
      projectIds: parameters.projectIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { FieldDetailsSchema, type FieldDetails } from '../models/fieldDetails';
import { PageFieldSchema } from '../models/pageField';
import type { Page } from '../models/page';
import type { Field } from '../models/field';
import { PageFieldProjectAssociationSchema } from '../models/pageFieldProjectAssociation';
import type { FieldProjectAssociation } from '../models/fieldProjectAssociation';
import { TaskProgressObjectSchema, type TaskProgressObject } from '../models/taskProgressObject';
import { PageProjectFieldSchema } from '../models/pageProjectField';
import type { ProjectField } from '../models/projectField';
import type { CreateCustomField } from '../parameters/createCustomField';
import type { GetFieldsPaginated } from '../parameters/getFieldsPaginated';
import type { GetTrashedFieldsPaginated } from '../parameters/getTrashedFieldsPaginated';
import type { UpdateCustomField } from '../parameters/updateCustomField';
import type { GetFieldProjectAssociations } from '../parameters/getFieldProjectAssociations';
import type { DeleteCustomField } from '../parameters/deleteCustomField';
import type { RestoreCustomField } from '../parameters/restoreCustomField';
import type { TrashCustomField } from '../parameters/trashCustomField';
import type { GetProjectFields } from '../parameters/getProjectFields';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns system and custom issue fields according to the following rules:
 *
 * - Fields that cannot be added to the issue navigator are always returned.
 * - Fields that cannot be placed on an issue screen are always returned.
 * - Fields that depend on global Jira settings are only returned if the setting is enabled. That is, timetracking fields,
 *   subtasks, votes, and watches.
 * - Fields that are not associated to any used field configurations or screens are not returned.
 * - For all other fields, this operation only returns the fields that the user has permission to view (that is, the field
 *   is used in at least one project that the user has _Browse Projects_ [project
 *   permission](https://confluence.atlassian.com/x/yodKLg) for.)
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export function getFields(client: Client, options?: RequestOptions): PageRequest<FieldDetails[]> {
  return requestPages({
    method: 'getFields',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<FieldDetails[]> = {
        url: '/rest/api/3/field',
        method: 'GET',
        schema: z.array(FieldDetailsSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a custom field.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createCustomField(
  client: Client,
  parameters: CreateCustomField,
  options?: RequestOptions,
): Promise<FieldDetails> {
  const config: SendRequestOptions<FieldDetails> = {
    url: '/rest/api/3/field',
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
      searcherKey: parameters.searcherKey,
      type: parameters.type,
    },
    schema: FieldDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of fields
 * for Classic Jira projects. The list can include:
 *
 * - All fields
 * - Specific fields, by defining `id`
 * - Fields that contain a string in the field name or description, by defining `query`
 * - Specific fields that contain a string in the field name or description, by defining `id` and `query`
 *
 * Use `type` must be set to `custom` to show custom fields only.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export function getFieldsPaginated(
  client: Client,
  parameters?: GetFieldsPaginated,
  options?: RequestOptions,
): PageRequest<Page<Field>, 'values'> {
  return requestPages({
    method: 'getFieldsPaginated',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Field>> = {
        url: '/rest/api/3/field/search',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          type: parameters?.type,
          id: parameters?.id,
          query: parameters?.query,
          orderBy: parameters?.orderBy,
          expand: parameters?.expand,
          projectIds: parameters?.projectIds,
        },
        schema: PageFieldSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of fields in
 * the trash. The list may be restricted to fields whose field name or description partially match a string.
 *
 * Only custom fields can be queried, `type` must be set to `custom`.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getTrashedFieldsPaginated(
  client: Client,
  parameters?: GetTrashedFieldsPaginated,
  options?: RequestOptions,
): PageRequest<Page<Field>, 'values'> {
  return requestPages({
    method: 'getTrashedFieldsPaginated',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Field>> = {
        url: '/rest/api/3/field/search/trashed',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          id: parameters?.id,
          query: parameters?.query,
          expand: Array.isArray(parameters?.expand) ? parameters.expand.join(',') : parameters?.expand,
          orderBy: parameters?.orderBy,
        },
        schema: PageFieldSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Updates a custom field.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function updateCustomField(
  client: Client,
  parameters: UpdateCustomField,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.fieldId}`,
    method: 'PUT',
    body: {
      description: parameters.description,
      name: parameters.name,
      searcherKey: parameters.searcherKey,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of project
 * associations for the given custom field. Each association contains the ID of a project the field is associated with.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getFieldProjectAssociations(
  client: Client,
  parameters: GetFieldProjectAssociations,
  options?: RequestOptions,
): PageRequest<Page<FieldProjectAssociation>, 'values'> {
  return requestPages({
    method: 'getFieldProjectAssociations',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<FieldProjectAssociation>> = {
        url: `/rest/api/3/field/${parameters.fieldId}/association/project`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageFieldProjectAssociationSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Deletes a custom field. The custom field is deleted whether it is in the trash or not. See [Edit or delete a custom
 * field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.
 *
 * This operation is [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the
 * `location` link in the response to determine the status of the task and use [Get
 * task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get) to
 * obtain subsequent updates.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deleteCustomField(
  client: Client,
  parameters: DeleteCustomField,
  options?: RequestOptions,
): Promise<TaskProgressObject> {
  const config: SendRequestOptions<TaskProgressObject> = {
    url: `/rest/api/3/field/${parameters.id}`,
    method: 'DELETE',
    schema: TaskProgressObjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Restores a custom field from trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw)
 * for more information on trashing and deleting custom fields.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function restoreCustomField(
  client: Client,
  parameters: RestoreCustomField,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.id}/restore`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Moves a custom field to trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for
 * more information on trashing and deleting custom fields.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function trashCustomField(
  client: Client,
  parameters: TrashCustomField,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/field/${parameters.id}/trash`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of fields
 * for the requested projects and work types.
 *
 * Only fields that are available for the specified combination of projects and work types are returned. This endpoint
 * allows filtering to specific fields if field IDs are provided.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 *
 * @experimental
 */
export function getProjectFields(
  client: Client,
  parameters: GetProjectFields,
  options?: RequestOptions,
): PageRequest<Page<ProjectField>, 'values'> {
  return requestPages({
    method: 'getProjectFields',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ProjectField>> = {
        url: '/rest/api/3/projects/fields',
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          projectId: parameters.projectId,
          workTypeId: parameters.workTypeId,
          fieldId: parameters.fieldId,
        },
        schema: PageProjectFieldSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

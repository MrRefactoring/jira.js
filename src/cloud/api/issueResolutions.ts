import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ResolutionIdSchema, type ResolutionId } from '../models/resolutionId';
import { PageResolutionJsonSchema } from '../models/pageResolutionJson';
import type { Page } from '../models/page';
import type { ResolutionJson } from '../models/resolutionJson';
import { ResolutionSchema, type Resolution } from '../models/resolution';
import { TaskProgressObjectSchema, type TaskProgressObject } from '../models/taskProgressObject';
import type { CreateResolution } from '../parameters/createResolution';
import type { SetDefaultResolution } from '../parameters/setDefaultResolution';
import type { MoveResolutions } from '../parameters/moveResolutions';
import type { SearchResolutions } from '../parameters/searchResolutions';
import type { GetResolution } from '../parameters/getResolution';
import type { UpdateResolution } from '../parameters/updateResolution';
import type { DeleteResolution } from '../parameters/deleteResolution';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Creates an issue resolution.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function createResolution(
  client: Client,
  parameters: CreateResolution,
  options?: RequestOptions,
): Promise<ResolutionId> {
  const config: SendRequestOptions<ResolutionId> = {
    url: '/rest/api/3/resolution',
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: ResolutionIdSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets default issue resolution.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function setDefaultResolution(
  client: Client,
  parameters: SetDefaultResolution,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/resolution/default',
    method: 'PUT',
    body: {
      id: parameters.id,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Changes the order of issue resolutions.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function moveResolutions(
  client: Client,
  parameters: MoveResolutions,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/resolution/move',
    method: 'PUT',
    body: {
      after: parameters.after,
      ids: parameters.ids,
      position: parameters.position,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of
 * resolutions. The list can contain all resolutions or a subset determined by any combination of these criteria:
 *
 * - A list of resolutions IDs.
 * - Whether the field configuration is a default. This returns resolutions from company-managed (classic) projects only,
 *   as there is no concept of default resolutions in team-managed projects.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 *
 * @experimental
 */
export function searchResolutions(
  client: Client,
  parameters?: SearchResolutions,
  options?: RequestOptions,
): PageRequest<Page<ResolutionJson>, 'values'> {
  return requestPages({
    method: 'searchResolutions',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ResolutionJson>> = {
        url: '/rest/api/3/resolution/search',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          id: parameters?.id,
          onlyDefault: parameters?.onlyDefault,
        },
        schema: PageResolutionJsonSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns an issue resolution value.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export async function getResolution(
  client: Client,
  parameters: GetResolution,
  options?: RequestOptions,
): Promise<Resolution> {
  const config: SendRequestOptions<Resolution> = {
    url: `/rest/api/3/resolution/${parameters.id}`,
    method: 'GET',
    schema: ResolutionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates an issue resolution.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateResolution(
  client: Client,
  parameters: UpdateResolution,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/resolution/${parameters.id}`,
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
 * Deletes an issue resolution.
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
export async function deleteResolution(
  client: Client,
  parameters: DeleteResolution,
  options?: RequestOptions,
): Promise<TaskProgressObject> {
  const config: SendRequestOptions<TaskProgressObject> = {
    url: `/rest/api/3/resolution/${parameters.id}`,
    method: 'DELETE',
    searchParams: {
      replaceWith: parameters.replaceWith,
    },
    schema: TaskProgressObjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PagePrioritySchemeWithPaginatedPrioritiesAndProjectsSchema } from '../models/pagePrioritySchemeWithPaginatedPrioritiesAndProjects';
import type { Page } from '../models/page';
import type { PrioritySchemeWithPaginatedPrioritiesAndProjects } from '../models/prioritySchemeWithPaginatedPrioritiesAndProjects';
import { PrioritySchemeIdSchema, type PrioritySchemeId } from '../models/prioritySchemeId';
import { PagePriorityWithSequenceSchema } from '../models/pagePriorityWithSequence';
import type { PriorityWithSequence } from '../models/priorityWithSequence';
import {
  UpdatePrioritySchemeResponseSchema,
  type UpdatePrioritySchemeResponse,
} from '../models/updatePrioritySchemeResponse';
import { PageProjectSchema } from '../models/pageProject';
import type { Project } from '../models/project';
import type { GetPrioritySchemes } from '../parameters/getPrioritySchemes';
import type { CreatePriorityScheme } from '../parameters/createPriorityScheme';
import type { GetSuggestedPrioritiesForMappings } from '../parameters/getSuggestedPrioritiesForMappings';
import type { GetAvailablePrioritiesByPriorityScheme } from '../parameters/getAvailablePrioritiesByPriorityScheme';
import type { UpdatePriorityScheme } from '../parameters/updatePriorityScheme';
import type { DeletePriorityScheme } from '../parameters/deletePriorityScheme';
import type { GetPrioritiesByPriorityScheme } from '../parameters/getPrioritiesByPriorityScheme';
import type { GetProjectsByPriorityScheme } from '../parameters/getProjectsByPriorityScheme';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of priority
 * schemes.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getPrioritySchemes(
  client: Client,
  parameters?: GetPrioritySchemes,
  options?: RequestOptions,
): PageRequest<Page<PrioritySchemeWithPaginatedPrioritiesAndProjects>, 'values'> {
  return requestPages({
    method: 'getPrioritySchemes',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<PrioritySchemeWithPaginatedPrioritiesAndProjects>> = {
        url: '/rest/api/3/priorityscheme',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          priorityId: parameters?.priorityId,
          schemeId: parameters?.schemeId,
          schemeName: parameters?.schemeName,
          onlyDefault: parameters?.onlyDefault,
          orderBy: parameters?.orderBy,
          expand: Array.isArray(parameters?.expand) ? parameters.expand.join(',') : parameters?.expand,
        },
        schema: PagePrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a new priority scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createPriorityScheme(
  client: Client,
  parameters: CreatePriorityScheme,
  options?: RequestOptions,
): Promise<PrioritySchemeId> {
  const config: SendRequestOptions<PrioritySchemeId> = {
    url: '/rest/api/3/priorityscheme',
    method: 'POST',
    body: {
      defaultPriorityId: parameters.defaultPriorityId,
      description: parameters.description,
      mappings: parameters.mappings,
      name: parameters.name,
      priorityIds: parameters.priorityIds,
      projectIds: parameters.projectIds,
    },
    schema: PrioritySchemeIdSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of
 * priorities that would require mapping, given a change in priorities or projects associated with a priority scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getSuggestedPrioritiesForMappings(
  client: Client,
  parameters: GetSuggestedPrioritiesForMappings,
  options?: RequestOptions,
): PageRequest<Page<PriorityWithSequence>, 'values'> {
  return requestPages({
    method: 'getSuggestedPrioritiesForMappings',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<PriorityWithSequence>> = {
        url: '/rest/api/3/priorityscheme/mappings',
        method: 'POST',
        body: {
          maxResults: parameters.maxResults,
          priorities: parameters.priorities,
          projects: parameters.projects,
          schemeId: parameters.schemeId,
          startAt: parameters.startAt,
        },
        schema: PagePriorityWithSequenceSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of
 * priorities available for adding to a priority scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getAvailablePrioritiesByPriorityScheme(
  client: Client,
  parameters: GetAvailablePrioritiesByPriorityScheme,
  options?: RequestOptions,
): PageRequest<Page<PriorityWithSequence>, 'values'> {
  return requestPages({
    method: 'getAvailablePrioritiesByPriorityScheme',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<PriorityWithSequence>> = {
        url: '/rest/api/3/priorityscheme/priorities/available',
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          query: parameters.query,
          schemeId: parameters.schemeId,
          exclude: parameters.exclude,
        },
        schema: PagePriorityWithSequenceSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Updates a priority scheme. This includes its details, the lists of priorities and projects in it
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function updatePriorityScheme(
  client: Client,
  parameters: UpdatePriorityScheme,
  options?: RequestOptions,
): Promise<UpdatePrioritySchemeResponse> {
  const config: SendRequestOptions<UpdatePrioritySchemeResponse> = {
    url: `/rest/api/3/priorityscheme/${parameters.schemeId}`,
    method: 'PUT',
    body: {
      defaultPriorityId: parameters.defaultPriorityId,
      description: parameters.description,
      mappings: parameters.mappings,
      name: parameters.name,
      priorities: parameters.priorities,
      projects: parameters.projects,
    },
    schema: UpdatePrioritySchemeResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a priority scheme.
 *
 * This operation is only available for priority schemes without any associated projects. Any associated projects must
 * be removed from the priority scheme before this operation can be performed.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deletePriorityScheme(
  client: Client,
  parameters: DeletePriorityScheme,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/priorityscheme/${parameters.schemeId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of
 * priorities by scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getPrioritiesByPriorityScheme(
  client: Client,
  parameters: GetPrioritiesByPriorityScheme,
  options?: RequestOptions,
): PageRequest<Page<PriorityWithSequence>, 'values'> {
  return requestPages({
    method: 'getPrioritiesByPriorityScheme',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<PriorityWithSequence>> = {
        url: `/rest/api/3/priorityscheme/${parameters.schemeId}/priorities`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PagePriorityWithSequenceSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of projects
 * by scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getProjectsByPriorityScheme(
  client: Client,
  parameters: GetProjectsByPriorityScheme,
  options?: RequestOptions,
): PageRequest<Page<Project>, 'values'> {
  return requestPages({
    method: 'getProjectsByPriorityScheme',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Project>> = {
        url: `/rest/api/3/priorityscheme/${parameters.schemeId}/projects`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          projectId: parameters.projectId,
          query: parameters.query,
        },
        schema: PageProjectSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

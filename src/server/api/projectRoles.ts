import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ProjectRoleSchema, type ProjectRole } from '../models/projectRole';
import { ProjectRoleActorsSchema, type ProjectRoleActors } from '../models/projectRoleActors';
import type { CreateProjectRole } from '../parameters/createProjectRole';
import type { GetProjectRolesById } from '../parameters/getProjectRolesById';
import type { PartialUpdateProjectRole } from '../parameters/partialUpdateProjectRole';
import type { FullyUpdateProjectRole } from '../parameters/fullyUpdateProjectRole';
import type { DeleteProjectRole } from '../parameters/deleteProjectRole';
import type { GetProjectRoleActorsForRole } from '../parameters/getProjectRoleActorsForRole';
import type { AddProjectRoleActorsToRole } from '../parameters/addProjectRoleActorsToRole';
import type { DeleteProjectRoleActorsFromRole } from '../parameters/deleteProjectRoleActorsFromRole';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Get all the ProjectRoles available in Jira. Currently this list is global. */
export function getAllProjectRoles(client: Client, options?: RequestOptions): PageRequest<ProjectRole[]> {
  return requestPages({
    method: 'getAllProjectRoles',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<ProjectRole[]> = {
        url: '/rest/api/2/role',
        method: 'GET',
        schema: z.array(ProjectRoleSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Creates a new ProjectRole to be available in Jira. The created role does not have any default actors assigned. */
export async function createProjectRole(
  client: Client,
  parameters: CreateProjectRole,
  options?: RequestOptions,
): Promise<ProjectRole> {
  const config: SendRequestOptions<ProjectRole> = {
    url: '/rest/api/2/role',
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: ProjectRoleSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific ProjectRole available in Jira. */
export async function getProjectRolesById(
  client: Client,
  parameters: GetProjectRolesById,
  options?: RequestOptions,
): Promise<ProjectRole> {
  const config: SendRequestOptions<ProjectRole> = {
    url: `/rest/api/2/role/${encodeURIComponent(parameters.id)}`,
    method: 'GET',
    schema: ProjectRoleSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Partially updates a roles name or description. */
export async function partialUpdateProjectRole(
  client: Client,
  parameters: PartialUpdateProjectRole,
  options?: RequestOptions,
): Promise<ProjectRole> {
  const config: SendRequestOptions<ProjectRole> = {
    url: `/rest/api/2/role/${encodeURIComponent(parameters.id)}`,
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: ProjectRoleSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Fully updates a roles. Both name and description must be given. */
export async function fullyUpdateProjectRole(
  client: Client,
  parameters: FullyUpdateProjectRole,
  options?: RequestOptions,
): Promise<ProjectRole> {
  const config: SendRequestOptions<ProjectRole> = {
    url: `/rest/api/2/role/${encodeURIComponent(parameters.id)}`,
    method: 'PUT',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: ProjectRoleSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Deletes a role. May return 403 in the future */
export async function deleteProjectRole(
  client: Client,
  parameters: DeleteProjectRole,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/role/${encodeURIComponent(parameters.id)}`,
    method: 'DELETE',
    searchParams: {
      swap: parameters.swap,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Gets default actors for the given role. */
export function getProjectRoleActorsForRole(
  client: Client,
  parameters: GetProjectRoleActorsForRole,
  options?: RequestOptions,
): PageRequest<ProjectRoleActors, 'actors'> {
  return requestPages({
    method: 'getProjectRoleActorsForRole',
    initial: parameters,
    key: 'actors',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ProjectRoleActors> = {
        url: `/rest/api/2/role/${encodeURIComponent(parameters.id)}/actors`,
        method: 'GET',
        schema: ProjectRoleActorsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Adds default actors to the given role. The request data should contain a list of usernames or a list of groups to
 * add.
 */
export async function addProjectRoleActorsToRole(
  client: Client,
  parameters: AddProjectRoleActorsToRole,
  options?: RequestOptions,
): Promise<ProjectRoleActors> {
  const config: SendRequestOptions<ProjectRoleActors> = {
    url: `/rest/api/2/role/${encodeURIComponent(parameters.id)}/actors`,
    method: 'POST',
    body: {
      group: parameters.group,
      user: parameters.user,
    },
    schema: ProjectRoleActorsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Removes default actor from the given role. */
export async function deleteProjectRoleActorsFromRole(
  client: Client,
  parameters: DeleteProjectRoleActorsFromRole,
  options?: RequestOptions,
): Promise<ProjectRoleActors> {
  const config: SendRequestOptions<ProjectRoleActors> = {
    url: `/rest/api/2/role/${encodeURIComponent(parameters.id)}/actors`,
    method: 'DELETE',
    searchParams: {
      user: parameters.user,
      group: parameters.group,
    },
    schema: ProjectRoleActorsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

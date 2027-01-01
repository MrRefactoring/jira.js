import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ProjectCategorySchema, type ProjectCategory } from '../models/projectCategory';
import type { CreateProjectCategory } from '../parameters/createProjectCategory';
import type { GetProjectCategoryById } from '../parameters/getProjectCategoryById';
import type { UpdateProjectCategory } from '../parameters/updateProjectCategory';
import type { RemoveProjectCategory } from '../parameters/removeProjectCategory';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Returns all project categories */
export function getAllProjectCategories(client: Client, options?: RequestOptions): PageRequest<ProjectCategory[]> {
  return requestPages({
    method: 'getAllProjectCategories',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<ProjectCategory[]> = {
        url: '/rest/api/2/projectCategory',
        method: 'GET',
        schema: z.array(ProjectCategorySchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Create a project category. */
export async function createProjectCategory(
  client: Client,
  parameters: CreateProjectCategory,
  options?: RequestOptions,
): Promise<ProjectCategory> {
  const config: SendRequestOptions<ProjectCategory> = {
    url: '/rest/api/2/projectCategory',
    method: 'POST',
    body: {
      description: parameters.description,
      id: parameters.id,
      name: parameters.name,
      self: parameters.self,
    },
    schema: ProjectCategorySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns a full representation of the project category that has the given id. */
export async function getProjectCategoryById(
  client: Client,
  parameters: GetProjectCategoryById,
  options?: RequestOptions,
): Promise<ProjectCategory> {
  const config: SendRequestOptions<ProjectCategory> = {
    url: `/rest/api/2/projectCategory/${encodeURIComponent(parameters.id)}`,
    method: 'GET',
    schema: ProjectCategorySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Modify a project category. */
export async function updateProjectCategory(
  client: Client,
  parameters: UpdateProjectCategory,
  options?: RequestOptions,
): Promise<ProjectCategory> {
  const config: SendRequestOptions<ProjectCategory> = {
    url: `/rest/api/2/projectCategory/${encodeURIComponent(parameters.id)}`,
    method: 'PUT',
    body: parameters.body,
    schema: ProjectCategorySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a project category. */
export async function removeProjectCategory(
  client: Client,
  parameters: RemoveProjectCategory,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/projectCategory/${encodeURIComponent(parameters.id)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

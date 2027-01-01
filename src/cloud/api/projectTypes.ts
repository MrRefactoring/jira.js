import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ProjectTypeSchema, type ProjectType } from '../models/projectType';
import type { GetProjectTypeByKey } from '../parameters/getProjectTypeByKey';
import type { GetAccessibleProjectTypeByKey } from '../parameters/getAccessibleProjectTypeByKey';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns all [project types](https://confluence.atlassian.com/x/Var1Nw), whether or not the instance has a valid
 * license for each type.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export function getAllProjectTypes(client: Client, options?: RequestOptions): PageRequest<ProjectType[]> {
  return requestPages({
    method: 'getAllProjectTypes',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<ProjectType[]> = {
        url: '/rest/api/3/project/type',
        method: 'GET',
        schema: z.array(ProjectTypeSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns all [project types](https://confluence.atlassian.com/x/Var1Nw) with a valid license. */
export function getAllAccessibleProjectTypes(client: Client, options?: RequestOptions): PageRequest<ProjectType[]> {
  return requestPages({
    method: 'getAllAccessibleProjectTypes',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<ProjectType[]> = {
        url: '/rest/api/3/project/type/accessible',
        method: 'GET',
        schema: z.array(ProjectTypeSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [project type](https://confluence.atlassian.com/x/Var1Nw).
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export async function getProjectTypeByKey(
  client: Client,
  parameters: GetProjectTypeByKey,
  options?: RequestOptions,
): Promise<ProjectType> {
  const config: SendRequestOptions<ProjectType> = {
    url: `/rest/api/3/project/type/${parameters.projectTypeKey}`,
    method: 'GET',
    schema: ProjectTypeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [project type](https://confluence.atlassian.com/x/Var1Nw) if it is accessible to the user.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export async function getAccessibleProjectTypeByKey(
  client: Client,
  parameters: GetAccessibleProjectTypeByKey,
  options?: RequestOptions,
): Promise<ProjectType> {
  const config: SendRequestOptions<ProjectType> = {
    url: `/rest/api/3/project/type/${parameters.projectTypeKey}/accessible`,
    method: 'GET',
    schema: ProjectTypeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

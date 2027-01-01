import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageScreenSchemeSchema } from '../models/pageScreenScheme';
import type { Page } from '../models/page';
import type { ScreenScheme } from '../models/screenScheme';
import { ScreenSchemeIdSchema, type ScreenSchemeId } from '../models/screenSchemeId';
import type { GetScreenSchemes } from '../parameters/getScreenSchemes';
import type { CreateScreenScheme } from '../parameters/createScreenScheme';
import type { UpdateScreenScheme } from '../parameters/updateScreenScheme';
import type { DeleteScreenScheme } from '../parameters/deleteScreenScheme';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of screen
 * schemes.
 *
 * Only screen schemes used in classic projects are returned.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getScreenSchemes(
  client: Client,
  parameters?: GetScreenSchemes,
  options?: RequestOptions,
): PageRequest<Page<ScreenScheme>, 'values'> {
  return requestPages({
    method: 'getScreenSchemes',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ScreenScheme>> = {
        url: '/rest/api/3/screenscheme',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          id: parameters?.id,
          expand: parameters?.expand,
          queryString: parameters?.queryString,
          orderBy: parameters?.orderBy,
        },
        schema: PageScreenSchemeSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a screen scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createScreenScheme(
  client: Client,
  parameters: CreateScreenScheme,
  options?: RequestOptions,
): Promise<ScreenSchemeId> {
  const config: SendRequestOptions<ScreenSchemeId> = {
    url: '/rest/api/3/screenscheme',
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
      screens: parameters.screens,
    },
    schema: ScreenSchemeIdSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates a screen scheme. Only screen schemes used in classic projects can be updated.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function updateScreenScheme(
  client: Client,
  parameters: UpdateScreenScheme,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/screenscheme/${parameters.screenSchemeId}`,
    method: 'PUT',
    body: {
      description: parameters.description,
      name: parameters.name,
      screens: parameters.screens,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a screen scheme. A screen scheme cannot be deleted if it is used in an issue type screen scheme.
 *
 * Only screens schemes used in classic projects can be deleted.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deleteScreenScheme(
  client: Client,
  parameters: DeleteScreenScheme,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/screenscheme/${parameters.screenSchemeId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

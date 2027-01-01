import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageScreenWithTabSchema } from '../models/pageScreenWithTab';
import type { Page } from '../models/page';
import type { ScreenWithTab } from '../models/screenWithTab';
import { PageScreenSchema } from '../models/pageScreen';
import { ScreenSchema, type Screen } from '../models/screen';
import { ScreenableFieldSchema, type ScreenableField } from '../models/screenableField';
import type { GetScreensForField } from '../parameters/getScreensForField';
import type { GetScreens } from '../parameters/getScreens';
import type { CreateScreen } from '../parameters/createScreen';
import type { AddFieldToDefaultScreen } from '../parameters/addFieldToDefaultScreen';
import type { UpdateScreen } from '../parameters/updateScreen';
import type { DeleteScreen } from '../parameters/deleteScreen';
import type { GetAvailableScreenFields } from '../parameters/getAvailableScreenFields';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of the
 * screens a field is used in.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getScreensForField(
  client: Client,
  parameters: GetScreensForField,
  options?: RequestOptions,
): PageRequest<Page<ScreenWithTab>, 'values'> {
  return requestPages({
    method: 'getScreensForField',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ScreenWithTab>> = {
        url: `/rest/api/3/field/${parameters.fieldId}/screens`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          expand: parameters.expand,
        },
        schema: PageScreenWithTabSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of all
 * screens or those specified by one or more screen IDs.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getScreens(
  client: Client,
  parameters?: GetScreens,
  options?: RequestOptions,
): PageRequest<Page<Screen>, 'values'> {
  return requestPages({
    method: 'getScreens',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Screen>> = {
        url: '/rest/api/3/screens',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          id: parameters?.id,
          queryString: parameters?.queryString,
          scope: parameters?.scope,
          orderBy: parameters?.orderBy,
        },
        schema: PageScreenSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a screen with a default field tab.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function createScreen(
  client: Client,
  parameters: CreateScreen,
  options?: RequestOptions,
): Promise<Screen> {
  const config: SendRequestOptions<Screen> = {
    url: '/rest/api/3/screens',
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: ScreenSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Adds a field to the default tab of the default screen.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function addFieldToDefaultScreen(
  client: Client,
  parameters: AddFieldToDefaultScreen,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/screens/addToDefault/${parameters.fieldId}`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates a screen. Only screens used in classic projects can be updated.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateScreen(
  client: Client,
  parameters: UpdateScreen,
  options?: RequestOptions,
): Promise<Screen> {
  const config: SendRequestOptions<Screen> = {
    url: `/rest/api/3/screens/${parameters.screenId}`,
    method: 'PUT',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: ScreenSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a screen. A screen cannot be deleted if it is used in a screen scheme, workflow, or workflow draft.
 *
 * Only screens used in classic projects can be deleted.
 *
 * @experimental
 */
export async function deleteScreen(client: Client, parameters: DeleteScreen, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/screens/${parameters.screenId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the fields that can be added to a tab on a screen.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function getAvailableScreenFields(
  client: Client,
  parameters: GetAvailableScreenFields,
  options?: RequestOptions,
): PageRequest<ScreenableField[]> {
  return requestPages({
    method: 'getAvailableScreenFields',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ScreenableField[]> = {
        url: `/rest/api/3/screens/${parameters.screenId}/availableFields`,
        method: 'GET',
        schema: z.array(ScreenableFieldSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

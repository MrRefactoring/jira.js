import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ScreenTabPageSchema, type ScreenTabPage } from '../models/screenTabPage';
import { ScreenableTabSchema, type ScreenableTab } from '../models/screenableTab';
import type { GetTabsForScreens } from '../parameters/getTabsForScreens';
import type { GetAllScreenTabs } from '../parameters/getAllScreenTabs';
import type { AddScreenTab } from '../parameters/addScreenTab';
import type { RenameScreenTab } from '../parameters/renameScreenTab';
import type { DeleteScreenTab } from '../parameters/deleteScreenTab';
import type { MoveScreenTab } from '../parameters/moveScreenTab';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns the list of tabs for a bulk of screens.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getTabsForScreens(
  client: Client,
  parameters?: GetTabsForScreens,
  options?: RequestOptions,
): PageRequest<ScreenTabPage, 'values'> {
  return requestPages({
    method: 'getTabsForScreens',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ScreenTabPage> = {
        url: '/rest/api/3/screens/tabs',
        method: 'GET',
        searchParams: {
          screenId: parameters?.screenId,
          tabId: parameters?.tabId,
          startAt: parameters?.startAt,
          maxResult: parameters?.maxResult,
        },
        schema: ScreenTabPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the list of tabs for a screen.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 * - _Administer projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is
 *   specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen
 *   Scheme.
 */
export function getAllScreenTabs(
  client: Client,
  parameters: GetAllScreenTabs,
  options?: RequestOptions,
): PageRequest<ScreenableTab[]> {
  return requestPages({
    method: 'getAllScreenTabs',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ScreenableTab[]> = {
        url: `/rest/api/3/screens/${parameters.screenId}/tabs`,
        method: 'GET',
        searchParams: {
          projectKey: parameters.projectKey,
        },
        schema: z.array(ScreenableTabSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a tab for a screen.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function addScreenTab(
  client: Client,
  parameters: AddScreenTab,
  options?: RequestOptions,
): Promise<ScreenableTab> {
  const config: SendRequestOptions<ScreenableTab> = {
    url: `/rest/api/3/screens/${parameters.screenId}/tabs`,
    method: 'POST',
    body: {
      id: parameters.id,
      name: parameters.name,
    },
    schema: ScreenableTabSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates the name of a screen tab.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function renameScreenTab(
  client: Client,
  parameters: RenameScreenTab,
  options?: RequestOptions,
): Promise<ScreenableTab> {
  const config: SendRequestOptions<ScreenableTab> = {
    url: `/rest/api/3/screens/${parameters.screenId}/tabs/${parameters.tabId}`,
    method: 'PUT',
    body: {
      id: parameters.id,
      name: parameters.name,
    },
    schema: ScreenableTabSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a screen tab.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deleteScreenTab(
  client: Client,
  parameters: DeleteScreenTab,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/screens/${parameters.screenId}/tabs/${parameters.tabId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Moves a screen tab.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function moveScreenTab(
  client: Client,
  parameters: MoveScreenTab,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/screens/${parameters.screenId}/tabs/${parameters.tabId}/move/${parameters.pos}`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

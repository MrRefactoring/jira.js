import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ScreenSchema, type Screen } from '../models/screen';
import { ScreenableFieldSchema, type ScreenableField } from '../models/screenableField';
import { ScreenableTabSchema, type ScreenableTab } from '../models/screenableTab';
import type { GetAllScreens } from '../parameters/getAllScreens';
import type { AddFieldToDefaultScreen } from '../parameters/addFieldToDefaultScreen';
import type { GetFieldsToAdd } from '../parameters/getFieldsToAdd';
import type { GetAllTabs } from '../parameters/getAllTabs';
import type { AddTab } from '../parameters/addTab';
import type { RenameTab } from '../parameters/renameTab';
import type { DeleteTab } from '../parameters/deleteTab';
import type { GetAllFields } from '../parameters/getAllFields';
import type { AddField } from '../parameters/addField';
import type { RemoveField } from '../parameters/removeField';
import type { MoveField } from '../parameters/moveField';
import type { UpdateShowWhenEmptyIndicator } from '../parameters/updateShowWhenEmptyIndicator';
import type { MoveTab } from '../parameters/moveTab';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Adds field or custom field to the default tab. */
export function getAllScreens(
  client: Client,
  parameters?: GetAllScreens,
  options?: RequestOptions,
): PageRequest<Screen[]> {
  return requestPages({
    method: 'getAllScreens',
    initial: parameters,
    key: null,
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Screen[]> = {
        url: '/rest/api/2/screens',
        method: 'GET',
        searchParams: {
          search: parameters?.search,
          expand: Array.isArray(parameters?.expand) ? parameters.expand.join(',') : parameters?.expand,
          maxResults: parameters?.maxResults,
          startAt: parameters?.startAt,
        },
        schema: z.array(ScreenSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Moves field on the given tab. */
export async function addFieldToDefaultScreen(
  client: Client,
  parameters: AddFieldToDefaultScreen,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/screens/addToDefault/${encodeURIComponent(parameters.fieldId)}`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Gets available fields for screen. i.e ones that haven't already been added. */
export function getFieldsToAdd(
  client: Client,
  parameters: GetFieldsToAdd,
  options?: RequestOptions,
): PageRequest<ScreenableField[]> {
  return requestPages({
    method: 'getFieldsToAdd',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ScreenableField[]> = {
        url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/availableFields`,
        method: 'GET',
        schema: z.array(ScreenableFieldSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns a list of all tabs for the given screen. */
export function getAllTabs(
  client: Client,
  parameters: GetAllTabs,
  options?: RequestOptions,
): PageRequest<ScreenableTab[]> {
  return requestPages({
    method: 'getAllTabs',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ScreenableTab[]> = {
        url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs`,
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

/** Creates tab for given screen. */
export async function addTab(client: Client, parameters: AddTab, options?: RequestOptions): Promise<ScreenableTab> {
  const config: SendRequestOptions<ScreenableTab> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs`,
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

/** Renames tab on given screen. */
export async function renameTab(
  client: Client,
  parameters: RenameTab,
  options?: RequestOptions,
): Promise<ScreenableTab> {
  const config: SendRequestOptions<ScreenableTab> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}`,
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

/** Deletes tab from given screen. */
export async function deleteTab(client: Client, parameters: DeleteTab, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Gets all fields for a given tab. */
export function getAllFields(
  client: Client,
  parameters: GetAllFields,
  options?: RequestOptions,
): PageRequest<ScreenableField[]> {
  return requestPages({
    method: 'getAllFields',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ScreenableField[]> = {
        url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}/fields`,
        method: 'GET',
        searchParams: {
          projectKey: parameters.projectKey,
        },
        schema: z.array(ScreenableFieldSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Adds field to the given tab. */
export async function addField(
  client: Client,
  parameters: AddField,
  options?: RequestOptions,
): Promise<ScreenableField> {
  const config: SendRequestOptions<ScreenableField> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}/fields`,
    method: 'POST',
    body: {
      fieldId: parameters.fieldId,
    },
    schema: ScreenableFieldSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Removes field from given tab. */
export async function removeField(client: Client, parameters: RemoveField, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}/fields/${encodeURIComponent(parameters.id)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Moves field on the given tab. */
export async function moveField(client: Client, parameters: MoveField, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}/fields/${encodeURIComponent(parameters.id)}/move`,
    method: 'POST',
    body: {
      after: parameters.after,
      position: parameters.position,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update 'showWhenEmptyIndicator' for given field on screen. */
export async function updateShowWhenEmptyIndicator(
  client: Client,
  parameters: UpdateShowWhenEmptyIndicator,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}/fields/${encodeURIComponent(parameters.id)}/updateShowWhenEmptyIndicator/${encodeURIComponent(parameters.newValue)}`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Moves tab position. */
export async function moveTab(client: Client, parameters: MoveTab, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/screens/${encodeURIComponent(parameters.screenId)}/tabs/${encodeURIComponent(parameters.tabId)}/move/${encodeURIComponent(parameters.pos)}`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

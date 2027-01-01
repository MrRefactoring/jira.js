import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageCustomFieldSchema } from '../models/pageCustomField';
import type { Page } from '../models/page';
import type { CustomField } from '../models/customField';
import { BulkDeleteResponseSchema, type BulkDeleteResponse } from '../models/bulkDeleteResponse';
import { CustomFieldOptionsSchema, type CustomFieldOptions } from '../models/customFieldOptions';
import { FieldSchema, type Field } from '../models/field';
import type { GetCustomFields } from '../parameters/getCustomFields';
import type { BulkDeleteCustomFields } from '../parameters/bulkDeleteCustomFields';
import type { GetCustomFieldOptions } from '../parameters/getCustomFieldOptions';
import type { CreateCustomField } from '../parameters/createCustomField';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Returns a list of Custom Fields in the given range. */
export function getCustomFields(
  client: Client,
  parameters?: GetCustomFields,
  options?: RequestOptions,
): PageRequest<Page<CustomField>, 'values'> {
  return requestPages({
    method: 'getCustomFields',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<CustomField>> = {
        url: '/rest/api/2/customFields',
        method: 'GET',
        searchParams: {
          sortColumn: parameters?.sortColumn,
          types: parameters?.types,
          search: parameters?.search,
          maxResults: parameters?.maxResults,
          sortOrder: parameters?.sortOrder,
          screenIds: parameters?.screenIds,
          lastValueUpdate: parameters?.lastValueUpdate,
          projectIds: parameters?.projectIds,
          startAt: parameters?.startAt,
        },
        schema: PageCustomFieldSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Deletes custom fields in bulk. */
export async function bulkDeleteCustomFields(
  client: Client,
  parameters: BulkDeleteCustomFields,
  options?: RequestOptions,
): Promise<BulkDeleteResponse> {
  const config: SendRequestOptions<BulkDeleteResponse> = {
    url: '/rest/api/2/customFields',
    method: 'DELETE',
    searchParams: {
      ids: parameters.ids,
    },
    schema: BulkDeleteResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns custom field's options defined in a given context composed of projects and issue types.
 *
 * @experimental
 */
export function getCustomFieldOptions(
  client: Client,
  parameters: GetCustomFieldOptions,
  options?: RequestOptions,
): PageRequest<CustomFieldOptions, 'options'> {
  return requestPages({
    method: 'getCustomFieldOptions',
    initial: parameters,
    key: 'options',
    strategy: 'page',
    fetchPage: async parameters => {
      const config: SendRequestOptions<CustomFieldOptions> = {
        url: `/rest/api/2/customFields/${encodeURIComponent(parameters.customFieldId)}/options`,
        method: 'GET',
        searchParams: {
          maxResults: parameters.maxResults,
          issueTypeIds: parameters.issueTypeIds,
          query: parameters.query,
          sortByOptionName: parameters.sortByOptionName,
          useAllContexts: parameters.useAllContexts,
          page: parameters.page,
          projectIds: parameters.projectIds,
        },
        schema: CustomFieldOptionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns a list of all fields, both System and Custom */
export function getFields(client: Client, options?: RequestOptions): PageRequest<Field[]> {
  return requestPages({
    method: 'getFields',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<Field[]> = {
        url: '/rest/api/2/field',
        method: 'GET',
        schema: z.array(FieldSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Creates a custom field using a definition */
export async function createCustomField(
  client: Client,
  parameters: CreateCustomField,
  options?: RequestOptions,
): Promise<Field> {
  const config: SendRequestOptions<Field> = {
    url: '/rest/api/2/field',
    method: 'POST',
    body: {
      description: parameters.description,
      id: parameters.id,
      issueTypeIds: parameters.issueTypeIds,
      name: parameters.name,
      projectIds: parameters.projectIds,
      searcherKey: parameters.searcherKey,
      self: parameters.self,
      type: parameters.type,
    },
    schema: FieldSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ObjectSchemaListSchema, type ObjectSchemaList } from '../models/objectSchemaList';
import { ObjectSchemaSchema, type ObjectSchema } from '../models/objectSchema';
import {
  ObjectTypeAttributeWithSiteInfoSchema,
  type ObjectTypeAttributeWithSiteInfo,
} from '../models/objectTypeAttributeWithSiteInfo';
import { ObjectTypeSchema, type ObjectType } from '../models/objectType';
import type { FindSchemas } from '../parameters/findSchemas';
import type { CreateSchema } from '../parameters/createSchema';
import type { LoadSchema } from '../parameters/loadSchema';
import type { UpdateSchema } from '../parameters/updateSchema';
import type { DeleteSchema } from '../parameters/deleteSchema';
import type { FindSchemaAttributes } from '../parameters/findSchemaAttributes';
import type { FindSchemaObjectTypes } from '../parameters/findSchemaObjectTypes';
import type { FindSchemaObjectTypesFlat } from '../parameters/findSchemaObjectTypesFlat';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Resource to find object schemas in Assets */
export function findSchemas(
  client: Client,
  parameters?: FindSchemas,
  options?: RequestOptions,
): PageRequest<ObjectSchemaList, 'values'> {
  return requestPages({
    method: 'findSchemas',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ObjectSchemaList> = {
        url: '/objectschema/list',
        method: 'GET',
        searchParams: {
          query: parameters?.query,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          includeCounts: parameters?.includeCounts,
        },
        schema: ObjectSchemaListSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Create a new object schema */
export async function createSchema(
  client: Client,
  parameters: CreateSchema,
  options?: RequestOptions,
): Promise<ObjectSchema> {
  const config: SendRequestOptions<ObjectSchema> = {
    url: '/objectschema/create',
    method: 'POST',
    body: {
      name: parameters.name,
      displayName: parameters.displayName,
      objectSchemaKey: parameters.objectSchemaKey,
      description: parameters.description,
    },
    schema: ObjectSchemaSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Find a schema by id */
export async function loadSchema(
  client: Client,
  parameters: LoadSchema,
  options?: RequestOptions,
): Promise<ObjectSchema> {
  const config: SendRequestOptions<ObjectSchema> = {
    url: `/objectschema/${parameters.id}`,
    method: 'GET',
    schema: ObjectSchemaSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update an object schema */
export async function updateSchema(
  client: Client,
  parameters: UpdateSchema,
  options?: RequestOptions,
): Promise<ObjectSchema> {
  const config: SendRequestOptions<ObjectSchema> = {
    url: `/objectschema/${parameters.id}`,
    method: 'PUT',
    body: {
      name: parameters.name,
      displayName: parameters.displayName,
      objectSchemaKey: parameters.objectSchemaKey,
      description: parameters.description,
    },
    schema: ObjectSchemaSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a schema */
export async function deleteSchema(
  client: Client,
  parameters: DeleteSchema,
  options?: RequestOptions,
): Promise<ObjectSchema> {
  const config: SendRequestOptions<ObjectSchema> = {
    url: `/objectschema/${parameters.id}`,
    method: 'DELETE',
    schema: ObjectSchemaSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Find all object type attributes for this object schema */
export function findSchemaAttributes(
  client: Client,
  parameters: FindSchemaAttributes,
  options?: RequestOptions,
): PageRequest<ObjectTypeAttributeWithSiteInfo[]> {
  return requestPages({
    method: 'findSchemaAttributes',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ObjectTypeAttributeWithSiteInfo[]> = {
        url: `/objectschema/${parameters.id}/attributes`,
        method: 'GET',
        searchParams: {
          onlyValueEditable: parameters.onlyValueEditable,
          extended: parameters.extended,
          query: parameters.query,
        },
        schema: z.array(ObjectTypeAttributeWithSiteInfoSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Find all object types for this object schema */
export function findSchemaObjectTypes(
  client: Client,
  parameters: FindSchemaObjectTypes,
  options?: RequestOptions,
): PageRequest<ObjectType[]> {
  return requestPages({
    method: 'findSchemaObjectTypes',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ObjectType[]> = {
        url: `/objectschema/${parameters.id}/objecttypes`,
        method: 'GET',
        searchParams: {
          excludeAbstract: parameters.excludeAbstract,
        },
        schema: z.array(ObjectTypeSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Find all object types for this object schema */
export function findSchemaObjectTypesFlat(
  client: Client,
  parameters: FindSchemaObjectTypesFlat,
  options?: RequestOptions,
): PageRequest<ObjectType[]> {
  return requestPages({
    method: 'findSchemaObjectTypesFlat',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ObjectType[]> = {
        url: `/objectschema/${parameters.id}/objecttypes/flat`,
        method: 'GET',
        searchParams: {
          query: parameters.query,
          exclude: parameters.exclude,
          includeObjectCounts: parameters.includeObjectCounts,
        },
        schema: z.array(ObjectTypeSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ReferenceTypeSchema, type ReferenceType } from '../models/referenceType';
import type { FindReferenceTypes } from '../parameters/findReferenceTypes';
import type { CreateReferenceType } from '../parameters/createReferenceType';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Get reference type */
export function findReferenceTypes(
  client: Client,
  parameters?: FindReferenceTypes,
  options?: RequestOptions,
): PageRequest<ReferenceType[]> {
  return requestPages({
    method: 'findReferenceTypes',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ReferenceType[]> = {
        url: '/config/referencetype',
        method: 'GET',
        searchParams: {
          objectSchemaId: parameters?.objectSchemaId,
          includeAll: parameters?.includeAll,
        },
        schema: z.array(ReferenceTypeSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Update a reference type */
export async function createReferenceType(
  client: Client,
  parameters: CreateReferenceType,
  options?: RequestOptions,
): Promise<ReferenceType> {
  const config: SendRequestOptions<ReferenceType> = {
    url: '/config/referencetype',
    method: 'POST',
    body: {
      name: parameters.name,
      displayName: parameters.displayName,
      description: parameters.description,
      color: parameters.color,
      objectSchemaId: parameters.objectSchemaId,
    },
    schema: ReferenceTypeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

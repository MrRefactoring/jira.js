import { type PageRequest, requestPages } from '#/core/pageRequest';
import { EntityPropertiesKeysSchema, type EntityPropertiesKeys } from '../models/entityPropertiesKeys';
import { EntityPropertySchema, type EntityProperty } from '../models/entityProperty';
import type { GetCommentPropertyKeys } from '../parameters/getCommentPropertyKeys';
import type { GetCommentProperty } from '../parameters/getCommentProperty';
import type { SetCommentProperty } from '../parameters/setCommentProperty';
import type { DeleteCommentProperty } from '../parameters/deleteCommentProperty';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the keys of all properties for the comment identified by the key or by the id.
 *
 * @experimental
 */
export function getCommentPropertyKeys(
  client: Client,
  parameters: GetCommentPropertyKeys,
  options?: RequestOptions,
): PageRequest<EntityPropertiesKeys, 'keys'> {
  return requestPages({
    method: 'getCommentPropertyKeys',
    initial: parameters,
    key: 'keys',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<EntityPropertiesKeys> = {
        url: `/rest/api/2/comment/${encodeURIComponent(parameters.commentId)}/properties`,
        method: 'GET',
        schema: EntityPropertiesKeysSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the value of the property with a given key from the comment identified by the key or by the id. The user who
 * retrieves the property is required to have permissions to read the comment.
 *
 * @experimental
 */
export async function getCommentProperty(
  client: Client,
  parameters: GetCommentProperty,
  options?: RequestOptions,
): Promise<EntityProperty> {
  const config: SendRequestOptions<EntityProperty> = {
    url: `/rest/api/2/comment/${encodeURIComponent(parameters.commentId)}/properties/${encodeURIComponent(parameters.propertyKey)}`,
    method: 'GET',
    schema: EntityPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the value of the specified comment's property.
 *
 * @experimental
 */
export async function setCommentProperty(
  client: Client,
  parameters: SetCommentProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/comment/${encodeURIComponent(parameters.commentId)}/properties/${encodeURIComponent(parameters.propertyKey)}`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes the property from the comment identified by the key or by the id. Ths user removing the property is required
 * to have permissions to administer the comment.
 *
 * @experimental
 */
export async function deleteCommentProperty(
  client: Client,
  parameters: DeleteCommentProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/comment/${encodeURIComponent(parameters.commentId)}/properties/${encodeURIComponent(parameters.propertyKey)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

import { type PageRequest, requestPages } from '#/core/pageRequest';
import { IconSchema, type Icon } from '../models/icon';
import type { GetIcon } from '../parameters/getIcon';
import type { GetIconImage } from '../parameters/getIconImage';
import { type Client, type RequestOptions, type SendRequestOptions, BufferSchema, type Buffer } from '#/core';
import { z } from 'zod';

/** Load a single icon by id */
export async function getIcon(client: Client, parameters: GetIcon, options?: RequestOptions): Promise<Icon> {
  const config: SendRequestOptions<Icon> = {
    url: `/icon/${parameters.id}`,
    method: 'GET',
    schema: IconSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Load a single icon PNG by id */
export async function getIconImage(
  client: Client,
  parameters: GetIconImage,
  options?: RequestOptions,
): Promise<Buffer> {
  const config: SendRequestOptions<Buffer> = {
    url: `/icon/${parameters.id}/icon.png`,
    method: 'GET',
    headers: {
      Accept: 'image/png',
    },
    searchParams: {
      size: parameters.size,
    },
    schema: BufferSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Return all global icons i.e. icons not associated with a particular object schema */
export function findGlobalIcons(client: Client, options?: RequestOptions): PageRequest<Icon[]> {
  return requestPages({
    method: 'findGlobalIcons',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<Icon[]> = {
        url: '/icon/global',
        method: 'GET',
        schema: z.array(IconSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

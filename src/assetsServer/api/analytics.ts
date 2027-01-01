import { type PageRequest, requestPages } from '#/core/pageRequest';
import { SchemaStatsSchema, type SchemaStats } from '../models/schemaStats';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Get the shape of the data held in each schema. */
export function getSchemaAnalytics(client: Client, options?: RequestOptions): PageRequest<SchemaStats[]> {
  return requestPages({
    method: 'getSchemaAnalytics',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<SchemaStats[]> = {
        url: '/rest/assets/1.0/analytics/schema',
        method: 'GET',
        schema: z.array(SchemaStatsSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

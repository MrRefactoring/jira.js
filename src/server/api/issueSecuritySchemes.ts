import { type PageRequest, requestPages } from '#/core/pageRequest';
import { SecuritySchemesJsonSchema, type SecuritySchemesJson } from '../models/securitySchemesJson';
import { SecuritySchemeJsonSchema, type SecuritySchemeJson } from '../models/securitySchemeJson';
import type { GetIssueSecurityScheme } from '../parameters/getIssueSecurityScheme';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Returns all issue security schemes that are defined. */
export function getIssueSecuritySchemes(
  client: Client,
  options?: RequestOptions,
): PageRequest<SecuritySchemesJson, 'issueSecuritySchemes'> {
  return requestPages({
    method: 'getIssueSecuritySchemes',
    initial: undefined,
    key: 'issueSecuritySchemes',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<SecuritySchemesJson> = {
        url: '/rest/api/2/issuesecurityschemes',
        method: 'GET',
        schema: SecuritySchemesJsonSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns the issue security scheme along with that are defined. */
export async function getIssueSecurityScheme(
  client: Client,
  parameters: GetIssueSecurityScheme,
  options?: RequestOptions,
): Promise<SecuritySchemeJson> {
  const config: SendRequestOptions<SecuritySchemeJson> = {
    url: `/rest/api/2/issuesecurityschemes/${encodeURIComponent(parameters.id)}`,
    method: 'GET',
    schema: SecuritySchemeJsonSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

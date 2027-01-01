import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageGetFieldAssociationSchemeResponseSchema } from '../models/pageGetFieldAssociationSchemeResponse';
import type { Page } from '../models/page';
import type { GetFieldAssociationSchemeResponse } from '../models/getFieldAssociationSchemeResponse';
import {
  CreateFieldAssociationSchemeResponseSchema,
  type CreateFieldAssociationSchemeResponse,
} from '../models/createFieldAssociationSchemeResponse';
import {
  FieldSchemeToFieldsResponseSchema,
  type FieldSchemeToFieldsResponse,
} from '../models/fieldSchemeToFieldsResponse';
import {
  MinimalFieldSchemeToFieldsResponseSchema,
  type MinimalFieldSchemeToFieldsResponse,
} from '../models/minimalFieldSchemeToFieldsResponse';
import {
  UpdateFieldSchemeParametersResponseSchema,
  type UpdateFieldSchemeParametersResponse,
} from '../models/updateFieldSchemeParametersResponse';
import {
  RemoveFieldParametersResultSchema,
  type RemoveFieldParametersResult,
} from '../models/removeFieldParametersResult';
import { PageGetProjectsWithFieldSchemesResponseSchema } from '../models/pageGetProjectsWithFieldSchemesResponse';
import type { GetProjectsWithFieldSchemesResponse } from '../models/getProjectsWithFieldSchemesResponse';
import {
  FieldSchemeToProjectsResponseSchema,
  type FieldSchemeToProjectsResponse,
} from '../models/fieldSchemeToProjectsResponse';
import {
  GetFieldAssociationSchemeByIdResponseSchema,
  type GetFieldAssociationSchemeByIdResponse,
} from '../models/getFieldAssociationSchemeByIdResponse';
import {
  UpdateFieldAssociationSchemeResponseSchema,
  type UpdateFieldAssociationSchemeResponse,
} from '../models/updateFieldAssociationSchemeResponse';
import {
  DeleteFieldAssociationSchemeResponseSchema,
  type DeleteFieldAssociationSchemeResponse,
} from '../models/deleteFieldAssociationSchemeResponse';
import { PageFieldAssociationSchemeFieldSearchResultSchema } from '../models/pageFieldAssociationSchemeFieldSearchResult';
import type { FieldAssociationSchemeFieldSearchResult } from '../models/fieldAssociationSchemeFieldSearchResult';
import {
  GetFieldAssociationParametersResponseSchema,
  type GetFieldAssociationParametersResponse,
} from '../models/getFieldAssociationParametersResponse';
import { PageFieldAssociationSchemeProjectSearchResultSchema } from '../models/pageFieldAssociationSchemeProjectSearchResult';
import type { FieldAssociationSchemeProjectSearchResult } from '../models/fieldAssociationSchemeProjectSearchResult';
import type { GetFieldAssociationSchemes } from '../parameters/getFieldAssociationSchemes';
import type { CreateFieldAssociationScheme } from '../parameters/createFieldAssociationScheme';
import type { UpdateFieldsAssociatedWithSchemes } from '../parameters/updateFieldsAssociatedWithSchemes';
import type { RemoveFieldsAssociatedWithSchemes } from '../parameters/removeFieldsAssociatedWithSchemes';
import type { UpdateFieldAssociationSchemeItemParameters } from '../parameters/updateFieldAssociationSchemeItemParameters';
import type { RemoveFieldAssociationSchemeItemParameters } from '../parameters/removeFieldAssociationSchemeItemParameters';
import type { GetProjectsWithFieldSchemes } from '../parameters/getProjectsWithFieldSchemes';
import type { AssociateProjectsToFieldAssociationSchemes } from '../parameters/associateProjectsToFieldAssociationSchemes';
import type { GetFieldAssociationScheme } from '../parameters/getFieldAssociationScheme';
import type { UpdateFieldAssociationScheme } from '../parameters/updateFieldAssociationScheme';
import type { DeleteFieldAssociationScheme } from '../parameters/deleteFieldAssociationScheme';
import type { CloneFieldAssociationScheme } from '../parameters/cloneFieldAssociationScheme';
import type { SearchFieldAssociationSchemeFields } from '../parameters/searchFieldAssociationSchemeFields';
import type { GetFieldAssociationSchemeItemParameters } from '../parameters/getFieldAssociationSchemeItemParameters';
import type { SearchFieldAssociationSchemeProjects } from '../parameters/searchFieldAssociationSchemeProjects';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * REST endpoint for retrieving a paginated list of field association schemes with optional filtering.
 *
 * This endpoint allows clients to fetch field association schemes with optional filtering by project IDs and text
 * queries. The response includes scheme details with navigation links and filter metadata when applicable.
 *
 * Filtering Behavior:
 *
 * - When projectId or query parameters are provided, the response includes matchedFilters metadata showing which filters
 *   were applied.
 * - When no filters are applied, matchedFilters is omitted from individual scheme objects
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getFieldAssociationSchemes(
  client: Client,
  parameters?: GetFieldAssociationSchemes,
  options?: RequestOptions,
): PageRequest<Page<GetFieldAssociationSchemeResponse>, 'values'> {
  return requestPages({
    method: 'getFieldAssociationSchemes',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<GetFieldAssociationSchemeResponse>> = {
        url: '/rest/api/3/config/fieldschemes',
        method: 'GET',
        searchParams: {
          projectId: parameters?.projectId,
          query: parameters?.query,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
        },
        schema: PageGetFieldAssociationSchemeResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Endpoint for creating a new field association scheme.
 *
 * A new scheme is **not** copied from, or based on, any existing field association scheme. Instead, it is initialised
 * with a minimal default set of critical fields sourced from the instance's own _system_ and _product_ fields (the
 * fields returned by the product's field API), rather than from a scheme you specify.
 *
 * To create a scheme that is based on an existing one, use the _Clone field scheme_ endpoint instead.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function createFieldAssociationScheme(
  client: Client,
  parameters: CreateFieldAssociationScheme,
  options?: RequestOptions,
): Promise<CreateFieldAssociationSchemeResponse> {
  const config: SendRequestOptions<CreateFieldAssociationSchemeResponse> = {
    url: '/rest/api/3/config/fieldschemes',
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: CreateFieldAssociationSchemeResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update fields associated with field association schemes.
 *
 * **Request body limits:** a single request can update associations for at most **100 fields** (the top-level field ID
 * keys of the request body), and each field association item may reference at most 50 field schemes. Exceeding a limit
 * returns a 400 response with an error such as "The fieldIds must contain no more than 100 items."
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateFieldsAssociatedWithSchemes(
  client: Client,
  parameters: UpdateFieldsAssociatedWithSchemes,
  options?: RequestOptions,
): Promise<FieldSchemeToFieldsResponse | undefined> {
  const config: SendRequestOptions<FieldSchemeToFieldsResponse> = {
    url: '/rest/api/3/config/fieldschemes/fields',
    method: 'PUT',
    body: parameters.body,
    schema: FieldSchemeToFieldsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Remove fields associated with field association schemes.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function removeFieldsAssociatedWithSchemes(
  client: Client,
  parameters: RemoveFieldsAssociatedWithSchemes,
  options?: RequestOptions,
): Promise<MinimalFieldSchemeToFieldsResponse | undefined> {
  const config: SendRequestOptions<MinimalFieldSchemeToFieldsResponse> = {
    url: '/rest/api/3/config/fieldschemes/fields',
    method: 'DELETE',
    body: parameters.body,
    schema: MinimalFieldSchemeToFieldsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update field association item parameters in field association schemes.
 *
 * **Request body limits:** a single request can update parameters for at most **100 fields** (the top-level field ID
 * keys of the request body). In addition, each field may include at most 50 update items, and each update item may
 * reference at most 50 field schemes. Exceeding any of these limits returns a 400 response with an error such as "The
 * fieldIds must contain no more than 100 items."
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateFieldAssociationSchemeItemParameters(
  client: Client,
  parameters: UpdateFieldAssociationSchemeItemParameters,
  options?: RequestOptions,
): Promise<UpdateFieldSchemeParametersResponse | undefined> {
  const config: SendRequestOptions<UpdateFieldSchemeParametersResponse> = {
    url: '/rest/api/3/config/fieldschemes/fields/parameters',
    method: 'PUT',
    body: parameters.body,
    schema: UpdateFieldSchemeParametersResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Remove field association parameters overrides for work types.
 *
 * **Request body limits:** a single request can remove at most **100 parameters**. The number of removals is counted as
 * the sum, across every removal entry, of the number of work types multiplied by the number of parameter names in that
 * entry. Exceeding this limit returns a 400 response with the error "Request exceeds maximum number of parameters that
 * can be removed 100".
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function removeFieldAssociationSchemeItemParameters(
  client: Client,
  parameters: RemoveFieldAssociationSchemeItemParameters,
  options?: RequestOptions,
): Promise<RemoveFieldParametersResult | undefined> {
  const config: SendRequestOptions<RemoveFieldParametersResult> = {
    url: '/rest/api/3/config/fieldschemes/fields/parameters',
    method: 'DELETE',
    body: parameters.body,
    schema: RemoveFieldParametersResultSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get projects with field association schemes. This will be a temporary API but useful when transitioning from the
 * legacy field configuration APIs to the new ones.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getProjectsWithFieldSchemes(
  client: Client,
  parameters: GetProjectsWithFieldSchemes,
  options?: RequestOptions,
): PageRequest<Page<GetProjectsWithFieldSchemesResponse>, 'values'> {
  return requestPages({
    method: 'getProjectsWithFieldSchemes',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<GetProjectsWithFieldSchemesResponse>> = {
        url: '/rest/api/3/config/fieldschemes/projects',
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          projectId: parameters.projectId,
        },
        schema: PageGetProjectsWithFieldSchemesResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Associate projects to field association schemes.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function associateProjectsToFieldAssociationSchemes(
  client: Client,
  parameters: AssociateProjectsToFieldAssociationSchemes,
  options?: RequestOptions,
): Promise<FieldSchemeToProjectsResponse | undefined> {
  const config: SendRequestOptions<FieldSchemeToProjectsResponse> = {
    url: '/rest/api/3/config/fieldschemes/projects',
    method: 'PUT',
    body: parameters.body,
    schema: FieldSchemeToProjectsResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Endpoint for fetching a field association scheme by its ID
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getFieldAssociationScheme(
  client: Client,
  parameters: GetFieldAssociationScheme,
  options?: RequestOptions,
): Promise<GetFieldAssociationSchemeByIdResponse> {
  const config: SendRequestOptions<GetFieldAssociationSchemeByIdResponse> = {
    url: `/rest/api/3/config/fieldschemes/${parameters.id}`,
    method: 'GET',
    schema: GetFieldAssociationSchemeByIdResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Endpoint for updating an existing field association scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateFieldAssociationScheme(
  client: Client,
  parameters: UpdateFieldAssociationScheme,
  options?: RequestOptions,
): Promise<UpdateFieldAssociationSchemeResponse> {
  const config: SendRequestOptions<UpdateFieldAssociationSchemeResponse> = {
    url: `/rest/api/3/config/fieldschemes/${parameters.id}`,
    method: 'PUT',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: UpdateFieldAssociationSchemeResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Delete a specified field association scheme
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function deleteFieldAssociationScheme(
  client: Client,
  parameters: DeleteFieldAssociationScheme,
  options?: RequestOptions,
): Promise<DeleteFieldAssociationSchemeResponse> {
  const config: SendRequestOptions<DeleteFieldAssociationSchemeResponse> = {
    url: `/rest/api/3/config/fieldschemes/${parameters.id}`,
    method: 'DELETE',
    schema: DeleteFieldAssociationSchemeResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Endpoint for cloning an existing field association scheme into a new one.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function cloneFieldAssociationScheme(
  client: Client,
  parameters: CloneFieldAssociationScheme,
  options?: RequestOptions,
): Promise<CreateFieldAssociationSchemeResponse> {
  const config: SendRequestOptions<CreateFieldAssociationSchemeResponse> = {
    url: `/rest/api/3/config/fieldschemes/${parameters.id}/clone`,
    method: 'POST',
    body: {
      description: parameters.description,
      name: parameters.name,
    },
    schema: CreateFieldAssociationSchemeResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Search for fields belonging to a given field association scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function searchFieldAssociationSchemeFields(
  client: Client,
  parameters: SearchFieldAssociationSchemeFields,
  options?: RequestOptions,
): PageRequest<Page<FieldAssociationSchemeFieldSearchResult>, 'values'> {
  return requestPages({
    method: 'searchFieldAssociationSchemeFields',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<FieldAssociationSchemeFieldSearchResult>> = {
        url: `/rest/api/3/config/fieldschemes/${parameters.id}/fields`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          fieldId: parameters.fieldId,
        },
        schema: PageFieldAssociationSchemeFieldSearchResultSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Retrieve field association parameters on a field association scheme
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getFieldAssociationSchemeItemParameters(
  client: Client,
  parameters: GetFieldAssociationSchemeItemParameters,
  options?: RequestOptions,
): PageRequest<GetFieldAssociationParametersResponse, 'workTypeParameters'> {
  return requestPages({
    method: 'getFieldAssociationSchemeItemParameters',
    initial: parameters,
    key: 'workTypeParameters',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<GetFieldAssociationParametersResponse> = {
        url: `/rest/api/3/config/fieldschemes/${parameters.id}/fields/${parameters.fieldId}/parameters`,
        method: 'GET',
        schema: GetFieldAssociationParametersResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * REST Endpoint for searching for projects belonging to a given field association scheme
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function searchFieldAssociationSchemeProjects(
  client: Client,
  parameters: SearchFieldAssociationSchemeProjects,
  options?: RequestOptions,
): PageRequest<Page<FieldAssociationSchemeProjectSearchResult>, 'values'> {
  return requestPages({
    method: 'searchFieldAssociationSchemeProjects',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<FieldAssociationSchemeProjectSearchResult>> = {
        url: `/rest/api/3/config/fieldschemes/${parameters.id}/projects`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          projectId: parameters.projectId,
          query: parameters.query,
        },
        schema: PageFieldAssociationSchemeProjectSearchResultSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

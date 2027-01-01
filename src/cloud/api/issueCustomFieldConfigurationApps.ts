import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageBulkContextualConfigurationSchema } from '../models/pageBulkContextualConfiguration';
import type { Page } from '../models/page';
import type { BulkContextualConfiguration } from '../models/bulkContextualConfiguration';
import { PageContextualConfigurationSchema } from '../models/pageContextualConfiguration';
import type { ContextualConfiguration } from '../models/contextualConfiguration';
import type { GetCustomFieldConfigurations } from '../parameters/getCustomFieldConfigurations';
import type { GetCustomFieldConfiguration } from '../parameters/getCustomFieldConfiguration';
import type { UpdateCustomFieldConfiguration } from '../parameters/updateCustomFieldConfiguration';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of
 * configurations for list of custom fields of a
 * [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by
 * a [Forge app](https://developer.atlassian.com/platform/forge/).
 *
 * The result can be filtered by one of these criteria:
 *
 * - `id`.
 * - `fieldContextId`.
 * - `issueId`.
 * - `projectKeyOrId` and `issueTypeId`.
 *
 * Otherwise, all configurations for the provided list of custom fields are returned.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required
 * for the Forge app that provided the custom field type.
 *
 * @experimental
 */
export function getCustomFieldConfigurations(
  client: Client,
  parameters: GetCustomFieldConfigurations,
  options?: RequestOptions,
): PageRequest<Page<BulkContextualConfiguration>, 'values'> {
  return requestPages({
    method: 'getCustomFieldConfigurations',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<BulkContextualConfiguration>> = {
        url: '/rest/api/3/app/field/context/configuration/list',
        method: 'POST',
        searchParams: {
          id: parameters.id,
          fieldContextId: parameters.fieldContextId,
          issueId: parameters.issueId,
          projectKeyOrId: parameters.projectKeyOrId,
          issueTypeId: parameters.issueTypeId,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        body: {
          fieldIdsOrKeys: parameters.fieldIdsOrKeys,
        },
        schema: PageBulkContextualConfigurationSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of
 * configurations for a custom field of a
 * [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by
 * a [Forge app](https://developer.atlassian.com/platform/forge/).
 *
 * The result can be filtered by one of these criteria:
 *
 * - `id`.
 * - `fieldContextId`.
 * - `issueId`.
 * - `projectKeyOrId` and `issueTypeId`.
 *
 * Otherwise, all configurations are returned.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required
 * for the Forge app that provided the custom field type.
 */
export function getCustomFieldConfiguration(
  client: Client,
  parameters: GetCustomFieldConfiguration,
  options?: RequestOptions,
): PageRequest<Page<ContextualConfiguration>, 'values'> {
  return requestPages({
    method: 'getCustomFieldConfiguration',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ContextualConfiguration>> = {
        url: `/rest/api/3/app/field/${parameters.fieldIdOrKey}/context/configuration`,
        method: 'GET',
        searchParams: {
          id: parameters.id,
          fieldContextId: parameters.fieldContextId,
          issueId: parameters.issueId,
          projectKeyOrId: parameters.projectKeyOrId,
          issueTypeId: parameters.issueTypeId,
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageContextualConfigurationSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Update the configuration for contexts of a custom field of a
 * [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by
 * a [Forge app](https://developer.atlassian.com/platform/forge/).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required
 * for the Forge app that created the custom field type.
 */
export async function updateCustomFieldConfiguration(
  client: Client,
  parameters: UpdateCustomFieldConfiguration,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/app/field/${parameters.fieldIdOrKey}/context/configuration`,
    method: 'PUT',
    body: {
      configurations: parameters.configurations,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

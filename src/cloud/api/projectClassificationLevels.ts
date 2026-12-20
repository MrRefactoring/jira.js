import type { GetProjectClassificationConfig } from '../parameters/getProjectClassificationConfig';
import type { GetDefaultProjectClassification } from '../parameters/getDefaultProjectClassification';
import type { UpdateDefaultProjectClassification } from '../parameters/updateDefaultProjectClassification';
import type { RemoveDefaultProjectClassification } from '../parameters/removeDefaultProjectClassification';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns the consolidated classification configuration for a project's admin settings page.
 *
 * This includes permitted classification levels (with status), the project's default classification level, the
 * organization's default classification level, and the container override setting.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** any
 * **one** of the following is sufficient.
 *
 * - _Browse Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getProjectClassificationConfig(
  client: Client,
  parameters: GetProjectClassificationConfig,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/classification-config`,
    method: 'GET',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the default data classification for a project.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** any
 * **one** of the following is sufficient.
 *
 * - _Browse Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getDefaultProjectClassification(
  client: Client,
  parameters: GetDefaultProjectClassification,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/classification-level/default`,
    method: 'GET',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates the default data classification level for a project.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** any
 * **one** of the following is sufficient.
 *
 * - _Administer projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function updateDefaultProjectClassification(
  client: Client,
  parameters: UpdateDefaultProjectClassification,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/classification-level/default`,
    method: 'PUT',
    body: {
      id: parameters.id,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Remove the default data classification level for a project.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** any
 * **one** of the following is sufficient.
 *
 * - _Administer projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function removeDefaultProjectClassification(
  client: Client,
  parameters: RemoveDefaultProjectClassification,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/classification-level/default`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

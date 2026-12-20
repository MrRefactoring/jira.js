import { ProjectTemplateModelSchema, type ProjectTemplateModel } from '../models/projectTemplateModel';
import { SaveTemplateResponseSchema, type SaveTemplateResponse } from '../models/saveTemplateResponse';
import type { CreateProjectWithCustomTemplate } from '../parameters/createProjectWithCustomTemplate';
import type { EditTemplate } from '../parameters/editTemplate';
import type { GetLiveProjectTemplate } from '../parameters/getLiveProjectTemplate';
import type { RemoveTemplate } from '../parameters/removeTemplate';
import type { SaveTemplate } from '../parameters/saveTemplate';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Creates a project based on a custom template provided in the request.
 *
 * The request body should contain the project details and the capabilities that comprise the project:
 *
 * - `details` - represents the project details settings
 * - `template` - represents a list of capabilities responsible for creating specific parts of a project
 *
 * A capability is defined as a unit of configuration for the project you want to create.
 *
 * This operation is:
 *
 * - [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the `Location` link
 *   in the response header to determine the status of the task and use [Get
 *   task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get)
 *   to obtain subsequent updates.
 *
 * _**Note: This API is only supported for Jira Enterprise edition.**_
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createProjectWithCustomTemplate(
  client: Client,
  parameters: CreateProjectWithCustomTemplate,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/project-template',
    method: 'POST',
    body: {
      details: parameters.details,
      template: parameters.template,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Edit custom template
 *
 * This API endpoint allows you to edit an existing customised template.
 *
 * _**Note: Custom Templates are only supported for Jira Enterprise edition.**_
 *
 * @experimental
 */
export async function editTemplate(client: Client, parameters: EditTemplate, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/project-template/edit-template',
    method: 'PUT',
    body: {
      templateDescription: parameters.templateDescription,
      templateGenerationOptions: parameters.templateGenerationOptions,
      templateKey: parameters.templateKey,
      templateName: parameters.templateName,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get custom template
 *
 * This API endpoint allows you to get a live custom project template details by either templateKey or projectId
 *
 * _**Note: Custom Templates are only supported for Jira Enterprise edition.**_
 *
 * @experimental
 */
export async function getLiveProjectTemplate(
  client: Client,
  parameters?: GetLiveProjectTemplate,
  options?: RequestOptions,
): Promise<ProjectTemplateModel> {
  const config: SendRequestOptions<ProjectTemplateModel> = {
    url: '/rest/api/3/project-template/live-template',
    method: 'GET',
    searchParams: {
      projectId: parameters?.projectId,
      templateKey: parameters?.templateKey,
    },
    schema: ProjectTemplateModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Remove custom template
 *
 * This API endpoint allows you to remove a specified customised template
 *
 * _**Note: Custom Templates are only supported for Jira Enterprise edition.**_
 *
 * @experimental
 */
export async function removeTemplate(
  client: Client,
  parameters: RemoveTemplate,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/project-template/remove-template',
    method: 'DELETE',
    searchParams: {
      templateKey: parameters.templateKey,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Save custom template
 *
 * This API endpoint allows you to save a customised template
 *
 * _**Note: Custom Templates are only supported for Jira Enterprise edition.**_
 *
 * @experimental
 */
export async function saveTemplate(
  client: Client,
  parameters: SaveTemplate,
  options?: RequestOptions,
): Promise<SaveTemplateResponse> {
  const config: SendRequestOptions<SaveTemplateResponse> = {
    url: '/rest/api/3/project-template/save-template',
    method: 'POST',
    body: {
      templateDescription: parameters.templateDescription,
      templateFromProjectRequest: parameters.templateFromProjectRequest,
      templateName: parameters.templateName,
    },
    schema: SaveTemplateResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

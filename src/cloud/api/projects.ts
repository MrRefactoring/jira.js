import { type PageRequest, requestPages } from '#/core/pageRequest';
import { ProjectIdentifiersSchema, type ProjectIdentifiers } from '../models/projectIdentifiers';
import { ProjectSchema, type Project } from '../models/project';
import { PageProjectSchema } from '../models/pageProject';
import type { Page } from '../models/page';
import { TaskProgressObjectSchema, type TaskProgressObject } from '../models/taskProgressObject';
import { IssueTypeWithStatusSchema, type IssueTypeWithStatus } from '../models/issueTypeWithStatus';
import { ProjectIssueTypeHierarchySchema, type ProjectIssueTypeHierarchy } from '../models/projectIssueTypeHierarchy';
import { NotificationSchemeSchema, type NotificationScheme } from '../models/notificationScheme';
import type { CreateProject } from '../parameters/createProject';
import type { GetRecentProjects } from '../parameters/getRecentProjects';
import type { SearchProjects } from '../parameters/searchProjects';
import type { GetProject } from '../parameters/getProject';
import type { UpdateProject } from '../parameters/updateProject';
import type { DeleteProject } from '../parameters/deleteProject';
import type { ArchiveProject } from '../parameters/archiveProject';
import type { DeleteProjectAsync } from '../parameters/deleteProjectAsync';
import type { RestoreProject } from '../parameters/restoreProject';
import type { GetAllStatuses } from '../parameters/getAllStatuses';
import type { GetHierarchy } from '../parameters/getHierarchy';
import type { GetNotificationSchemeForProject } from '../parameters/getNotificationSchemeForProject';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Creates a project based on a project type template, as shown in the following table:
 *
 * | Project Type Key   | Project Template Key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
 * | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
 * | `business`         | `com.atlassian.jira-core-project-templates:jira-core-simplified-content-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval`, `com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking`, `com.atlassian.jira-core-project-templates:jira-core-simplified-process-control`, `com.atlassian.jira-core-project-templates:jira-core-simplified-procurement`, `com.atlassian.jira-core-project-templates:jira-core-simplified-project-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment`, `com.atlassian.jira-core-project-templates:jira-core-simplified-task-tracking`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
 * | `service_desk`     | `com.atlassian.servicedesk:simplified-it-service-management`, `com.atlassian.servicedesk:simplified-external-service-desk`, `com.atlassian.servicedesk:simplified-hr-service-desk`, `com.atlassian.servicedesk:simplified-facilities-service-desk`, `com.atlassian.servicedesk:simplified-legal-service-desk`, `com.atlassian.servicedesk:simplified-analytics-service-desk`, `com.atlassian.servicedesk:simplified-marketing-service-desk`, `com.atlassian.servicedesk:simplified-design-service-desk`, `com.atlassian.servicedesk:simplified-sales-service-desk`, `com.atlassian.servicedesk:simplified-finance-service-desk`, `com.atlassian.servicedesk:company-managed-blank-service-project`, `com.atlassian.servicedesk:company-managed-general-service-project`, `com.atlassian.servicedesk:team-managed-general-service-project`, `com.atlassian.servicedesk:next-gen-it-service-desk`, `com.atlassian.servicedesk:next-gen-hr-service-desk`, `com.atlassian.servicedesk:next-gen-legal-service-desk`, `com.atlassian.servicedesk:next-gen-marketing-service-desk`, `com.atlassian.servicedesk:next-gen-facilities-service-desk`, `com.atlassian.servicedesk:next-gen-analytics-service-desk`, `com.atlassian.servicedesk:next-gen-finance-service-desk`, `com.atlassian.servicedesk:next-gen-design-service-desk`, `com.atlassian.servicedesk:next-gen-sales-service-desk` |
 * | `software`         | `com.pyxis.greenhopper.jira:gh-simplified-agility-kanban`, `com.pyxis.greenhopper.jira:gh-simplified-agility-scrum`, `com.pyxis.greenhopper.jira:gh-simplified-basic`, `com.pyxis.greenhopper.jira:gh-simplified-kanban-classic`, `com.pyxis.greenhopper.jira:gh-simplified-scrum-classic`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
 * | `customer_service` | `com.atlassian.jcs:customer-service-management`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
 *
 * The project types are available according to the installed Jira features as follows:
 *
 * - Jira Core, the default, enables `business` projects.
 * - Jira Service Management enables `service_desk` projects.
 * - Jira Software enables `software` projects.
 * - Jira Customer Service enables `customer_service` projects.
 *
 * To determine which features are installed, go to **Jira settings** > **Apps** > **Manage apps** and review the System
 * Apps list. To add Jira Software or Jira Service Management into a JIRA instance, use **Jira settings** > **Apps** >
 * **Finding new apps**. For more information, see [ Managing add-ons](https://confluence.atlassian.com/x/S31NLg).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createProject(
  client: Client,
  parameters: CreateProject,
  options?: RequestOptions,
): Promise<ProjectIdentifiers> {
  const config: SendRequestOptions<ProjectIdentifiers> = {
    url: '/rest/api/3/project',
    method: 'POST',
    body: {
      assigneeType: parameters.assigneeType,
      avatarId: parameters.avatarId,
      categoryId: parameters.categoryId,
      description: parameters.description,
      fieldScheme: parameters.fieldScheme,
      issueSecurityScheme: parameters.issueSecurityScheme,
      issueTypeScheme: parameters.issueTypeScheme,
      issueTypeScreenScheme: parameters.issueTypeScreenScheme,
      key: parameters.key,
      leadAccountId: parameters.leadAccountId,
      name: parameters.name,
      notificationScheme: parameters.notificationScheme,
      permissionScheme: parameters.permissionScheme,
      projectTemplateKey: parameters.projectTemplateKey,
      projectTypeKey: parameters.projectTypeKey,
      url: parameters.url,
      workflowScheme: parameters.workflowScheme,
    },
    schema: ProjectIdentifiersSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a list of up to 20 projects recently viewed by the user that are still visible to the user.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Projects
 * are returned only where the user has one of:
 *
 * - _Browse Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getRecentProjects(
  client: Client,
  parameters?: GetRecentProjects,
  options?: RequestOptions,
): PageRequest<Project[]> {
  return requestPages({
    method: 'getRecentProjects',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Project[]> = {
        url: '/rest/api/3/project/recent',
        method: 'GET',
        searchParams: {
          expand: parameters?.expand,
          properties: parameters?.properties,
        },
        schema: z.array(ProjectSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of projects
 * visible to the user.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Projects
 * are returned only where the user has one of:
 *
 * - _Browse Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export function searchProjects(
  client: Client,
  parameters?: SearchProjects,
  options?: RequestOptions,
): PageRequest<Page<Project>, 'values'> {
  return requestPages({
    method: 'searchProjects',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Project>> = {
        url: '/rest/api/3/project/search',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          orderBy: parameters?.orderBy,
          id: parameters?.id,
          keys: parameters?.keys,
          query: parameters?.query,
          typeKey: parameters?.typeKey,
          categoryId: parameters?.categoryId,
          action: parameters?.action,
          expand: parameters?.expand,
          status: parameters?.status,
          properties: parameters?.properties,
          propertyQuery: parameters?.propertyQuery,
          nullsLast: parameters?.nullsLast,
        },
        schema: PageProjectSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the [project details](https://confluence.atlassian.com/x/ahLpNw) for a project.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 */
export async function getProject(client: Client, parameters: GetProject, options?: RequestOptions): Promise<Project> {
  const config: SendRequestOptions<Project> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}`,
    method: 'GET',
    searchParams: {
      expand: parameters.expand,
      properties: parameters.properties,
    },
    schema: ProjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates the [project details](https://confluence.atlassian.com/x/ahLpNw) of a project.
 *
 * All parameters are optional in the body of the request. Schemes will only be updated if they are included in the
 * request, any omitted schemes will be left unchanged.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg). is only needed when changing the
 * schemes or project key. Otherwise you will only need _Administer Projects_ [project
 * permission](https://confluence.atlassian.com/x/yodKLg)
 */
export async function updateProject(
  client: Client,
  parameters: UpdateProject,
  options?: RequestOptions,
): Promise<Project> {
  const config: SendRequestOptions<Project> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}`,
    method: 'PUT',
    searchParams: {
      expand: parameters.expand,
    },
    body: {
      assigneeType: parameters.assigneeType,
      avatarId: parameters.avatarId,
      categoryId: parameters.categoryId,
      description: parameters.description,
      issueSecurityScheme: parameters.issueSecurityScheme,
      key: parameters.key,
      leadAccountId: parameters.leadAccountId,
      name: parameters.name,
      notificationScheme: parameters.notificationScheme,
      permissionScheme: parameters.permissionScheme,
      releasedProjectKeys: parameters.releasedProjectKeys,
      url: parameters.url,
    },
    schema: ProjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a project.
 *
 * You can't delete a project if it's archived. To delete an archived project, restore the project and then delete it.
 * To restore a project, use the Jira UI.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deleteProject(
  client: Client,
  parameters: DeleteProject,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}`,
    method: 'DELETE',
    searchParams: {
      enableUndo: parameters.enableUndo,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Archives a project. You can't delete a project if it's archived. To delete an archived project, restore the project
 * and then delete it. To restore a project, use the Jira UI.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function archiveProject(
  client: Client,
  parameters: ArchiveProject,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/archive`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a project asynchronously.
 *
 * This operation is:
 *
 * - Transactional, that is, if part of the delete fails the project is not deleted.
 * - [asynchronous](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#async). Follow the `location` link
 *   in the response to determine the status of the task and use [Get
 *   task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-task/#api-rest-api-3-task-taskId-get)
 *   to obtain subsequent updates.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function deleteProjectAsync(
  client: Client,
  parameters: DeleteProjectAsync,
  options?: RequestOptions,
): Promise<TaskProgressObject> {
  const config: SendRequestOptions<TaskProgressObject> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/delete`,
    method: 'POST',
    schema: TaskProgressObjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Restores a project that has been archived or placed in the Jira recycle bin.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg)for Company managed projects.
 * - _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg) or _Administer projects_ [project
 *   permission](https://confluence.atlassian.com/x/yodKLg) for the project for Team managed projects.
 *
 * @experimental
 */
export async function restoreProject(
  client: Client,
  parameters: RestoreProject,
  options?: RequestOptions,
): Promise<Project> {
  const config: SendRequestOptions<Project> = {
    url: `/rest/api/3/project/${parameters.projectIdOrKey}/restore`,
    method: 'POST',
    schema: ProjectSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the valid statuses for a project. The statuses are grouped by issue type, as each project has a set of valid
 * issue types and each issue type has a set of valid statuses.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * Projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 */
export function getAllStatuses(
  client: Client,
  parameters: GetAllStatuses,
  options?: RequestOptions,
): PageRequest<IssueTypeWithStatus[]> {
  return requestPages({
    method: 'getAllStatuses',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<IssueTypeWithStatus[]> = {
        url: `/rest/api/3/project/${parameters.projectIdOrKey}/statuses`,
        method: 'GET',
        schema: z.array(IssueTypeWithStatusSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Get the issue type hierarchy for a next-gen project.
 *
 * The issue type hierarchy for a project consists of:
 *
 * - _Epic_ at level 1 (optional).
 * - One or more issue types at level 0 such as _Story_, _Task_, or _Bug_. Where the issue type _Epic_ is defined, these
 *   issue types are used to break down the content of an epic.
 * - _Subtask_ at level -1 (optional). This issue type enables level 0 issue types to be broken down into components.
 *   Issues based on a level -1 issue type must have a parent issue.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** _Browse
 * projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.
 */
export function getHierarchy(
  client: Client,
  parameters: GetHierarchy,
  options?: RequestOptions,
): PageRequest<ProjectIssueTypeHierarchy, 'hierarchy'> {
  return requestPages({
    method: 'getHierarchy',
    initial: parameters,
    key: 'hierarchy',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<ProjectIssueTypeHierarchy> = {
        url: `/rest/api/3/project/${parameters.projectId}/hierarchy`,
        method: 'GET',
        schema: ProjectIssueTypeHierarchySchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Gets a [notification scheme](https://confluence.atlassian.com/x/8YdKLg) associated with the project.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg) or _Administer Projects_ [project
 * permission](https://confluence.atlassian.com/x/yodKLg).
 */
export async function getNotificationSchemeForProject(
  client: Client,
  parameters: GetNotificationSchemeForProject,
  options?: RequestOptions,
): Promise<NotificationScheme> {
  const config: SendRequestOptions<NotificationScheme> = {
    url: `/rest/api/3/project/${parameters.projectKeyOrId}/notificationscheme`,
    method: 'GET',
    searchParams: {
      expand: parameters.expand,
    },
    schema: NotificationSchemeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

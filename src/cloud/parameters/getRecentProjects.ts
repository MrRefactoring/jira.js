import { z } from 'zod';
import { openEnum } from '#/core';
import { StringListSchema } from '../models';

/** @experimental */
export const GetRecentProjectsSchema = z.object({
  /**
   * Use [expand](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#expansion) to include additional
   * information in the response. This parameter accepts a comma-separated list. Expanded options include:
   *
   * - `description` Returns the project description.
   * - `projectKeys` Returns all project keys associated with a project.
   * - `lead` Returns information about the project lead.
   * - `issueTypes` Returns all issue types associated with the project.
   * - `url` Returns the URL associated with the project.
   * - `permissions` Returns the permissions associated with the project.
   * - `insight` EXPERIMENTAL. Returns the insight details of total issue count and last issue update time for the
   *   project.
   * - `*` Returns the project with all available expand options.
   */
  expand: z
    .union([
      openEnum(['description', 'projectKeys', 'lead', 'issueTypes', 'url', 'permissions', 'insight', '*']),
      z.array(openEnum(['description', 'projectKeys', 'lead', 'issueTypes', 'url', 'permissions', 'insight', '*'])),
    ])
    .optional(),
  /**
   * EXPERIMENTAL. A list of project properties to return for the project. This parameter accepts a comma-separated
   * list. Invalid property names are ignored.
   *
   * @experimental
   */
  properties: z.union([z.array(StringListSchema).optional(), z.string(), z.array(z.string())]).optional(),
});

/** @experimental */
export type GetRecentProjects = z.input<typeof GetRecentProjectsSchema> & {
  /**
   * EXPERIMENTAL. A list of project properties to return for the project. This parameter accepts a comma-separated
   * list. Invalid property names are ignored.
   *
   * @experimental
   */
  properties?: z.input<typeof GetRecentProjectsSchema>['properties'];
};

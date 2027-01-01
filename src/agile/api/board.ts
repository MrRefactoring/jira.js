import { resolveJql } from '#/core/customFields';
import type { IssueSelection, SelectParameters, SelectedPage } from '#/core/issueSelection';
import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageBoardSchema } from '../models/pageBoard';
import type { Page } from '../models/page';
import { BoardSchema, type Board } from '../models/board';
import { PageBoardFilterSchema } from '../models/pageBoardFilter';
import type { BoardFilter } from '../models/boardFilter';
import { SoftwareIssueResultsSchema, type SoftwareIssueResults } from '../models/softwareIssueResults';
import { IssueCountSchema, type IssueCount } from '../models/issueCount';
import { GetConfigurationSchema, type GetConfiguration } from '../models/getConfiguration';
import { GetEpicsSchema, type GetEpics } from '../models/getEpics';
import { GetFeaturesForBoardSchema, type GetFeaturesForBoard } from '../models/getFeaturesForBoard';
import { ToggleFeaturesSchema, type ToggleFeatures } from '../models/toggleFeatures';
import { MoveIssuesToBoardSchema, type MoveIssuesToBoard } from '../models/moveIssuesToBoard';
import { GetProjectsSchema, type GetProjects } from '../models/getProjects';
import { GetProjectsFullSchema, type GetProjectsFull } from '../models/getProjectsFull';
import { PropertyKeysSchema, type PropertyKeys } from '../models/propertyKeys';
import { EntityPropertySchema, type EntityProperty } from '../models/entityProperty';
import { PageQuickFilterSchema } from '../models/pageQuickFilter';
import { QuickFilterSchema, type QuickFilter } from '../models/quickFilter';
import { GetReportsForBoardSchema, type GetReportsForBoard } from '../models/getReportsForBoard';
import { GetAllSprintsSchema, type GetAllSprints } from '../models/getAllSprints';
import { GetAllVersionsSchema, type GetAllVersions } from '../models/getAllVersions';
import type { GetAllBoards } from '../parameters/getAllBoards';
import type { CreateBoard } from '../parameters/createBoard';
import type { GetBoardByFilterId } from '../parameters/getBoardByFilterId';
import type { GetBoard } from '../parameters/getBoard';
import type { DeleteBoard } from '../parameters/deleteBoard';
import type { GetIssuesForBacklog } from '../parameters/getIssuesForBacklog';
import type { GetApproximateIssueCountForBacklog } from '../parameters/getApproximateIssueCountForBacklog';
import type { GetConfiguration as GetConfigurationParameters } from '../parameters/getConfiguration';
import type { GetEpics as GetEpicsParameters } from '../parameters/getEpics';
import type { GetIssuesWithoutEpicForBoard } from '../parameters/getIssuesWithoutEpicForBoard';
import type { GetBoardIssuesForEpic } from '../parameters/getBoardIssuesForEpic';
import type { GetFeaturesForBoard as GetFeaturesForBoardParameters } from '../parameters/getFeaturesForBoard';
import type { ToggleFeatures as ToggleFeaturesParameters } from '../parameters/toggleFeatures';
import type { MoveIssuesToBoard as MoveIssuesToBoardParameters } from '../parameters/moveIssuesToBoard';
import type { GetIssuesForBoard } from '../parameters/getIssuesForBoard';
import type { GetApproximateIssueCountForBoard } from '../parameters/getApproximateIssueCountForBoard';
import type { GetProjects as GetProjectsParameters } from '../parameters/getProjects';
import type { GetProjectsFull as GetProjectsFullParameters } from '../parameters/getProjectsFull';
import type { GetBoardPropertyKeys } from '../parameters/getBoardPropertyKeys';
import type { GetBoardProperty } from '../parameters/getBoardProperty';
import type { SetBoardProperty } from '../parameters/setBoardProperty';
import type { DeleteBoardProperty } from '../parameters/deleteBoardProperty';
import type { GetAllQuickFilters } from '../parameters/getAllQuickFilters';
import type { GetQuickFilter } from '../parameters/getQuickFilter';
import type { GetReportsForBoard as GetReportsForBoardParameters } from '../parameters/getReportsForBoard';
import type { GetAllSprints as GetAllSprintsParameters } from '../parameters/getAllSprints';
import type { GetBoardIssuesForSprint } from '../parameters/getBoardIssuesForSprint';
import type { GetAllVersions as GetAllVersionsParameters } from '../parameters/getAllVersions';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns all boards. This only includes boards that the user has permission to view.
 *
 * **Deprecation notice:** The required OAuth 2.0 scopes will be updated on February 15, 2024.
 *
 * - `read:board-scope:jira-software`, `read:project:jira`
 */
export function getAllBoards(
  client: Client,
  parameters?: GetAllBoards,
  options?: RequestOptions,
): PageRequest<Page<Board>, 'values'> {
  return requestPages({
    method: 'getAllBoards',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Board>> = {
        url: '/rest/agile/1.0/board',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          type: parameters?.type,
          name: parameters?.name,
          projectKeyOrId: parameters?.projectKeyOrId,
          accountIdLocation: parameters?.accountIdLocation,
          projectLocation: parameters?.projectLocation,
          includePrivate: parameters?.includePrivate,
          negateLocationFiltering: parameters?.negateLocationFiltering,
          orderBy: parameters?.orderBy,
          expand: parameters?.expand,
          projectTypeLocation: parameters?.projectTypeLocation,
          filterId: parameters?.filterId,
        },
        schema: PageBoardSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a new board. Board name, type and filter ID is required.
 *
 * - `name` - Must be less than 255 characters.
 * - `type` - Valid values: scrum, kanban
 * - `filterId` - ID of a filter that the user has permissions to view. Note, if the user does not have the 'Create shared
 *   objects' permission and tries to create a shared board, a private board will be created instead (remember that
 *   board sharing depends on the filter sharing).
 * - `location` - The container that the board will be located in. `location` must include the `type` property (Valid
 *   values: project, user). If choosing 'project', then a project must be specified by a `projectKeyOrId` property in
 *   `location`. If choosing 'user', the current user is chosen by default. The `projectKeyOrId` property should not be
 *   provided.
 *
 * Note:
 *
 * - If you want to create a new project with an associated board, use the [Jira platform REST
 *   API](https://docs.atlassian.com/jira/REST/latest). For more information, see the [Create
 *   project](https://developer.atlassian.com/cloud/jira/software/rest/intro#api-rest-api-3-project-post) method. The
 *   `projectTypeKey` for software boards must be 'software' and the `projectTemplateKey` must be either
 *   `com.pyxis.greenhopper.jira:gh-kanban-template` or `com.pyxis.greenhopper.jira:gh-scrum-template`.
 * - You can create a filter using the [Jira REST API](https://docs.atlassian.com/jira/REST/latest). For more information,
 *   see the [Create filter](https://developer.atlassian.com/cloud/jira/software/rest/intro#api-rest-api-3-filter-post)
 *   method.
 * - If you do not ORDER BY the Rank field for the filter of your board, you will not be able to reorder issues on the
 *   board.
 */
export async function createBoard(client: Client, parameters: CreateBoard, options?: RequestOptions): Promise<Board> {
  const config: SendRequestOptions<Board> = {
    url: '/rest/agile/1.0/board',
    method: 'POST',
    body: {
      filterId: parameters.filterId,
      location: parameters.location,
      name: parameters.name,
      type: parameters.type,
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns any boards which use the provided filter id. This method can be executed by users without a valid software
 * license in order to find which boards are using a particular filter.
 */
export function getBoardByFilterId(
  client: Client,
  parameters: GetBoardByFilterId,
  options?: RequestOptions,
): PageRequest<Page<BoardFilter>, 'values'> {
  return requestPages({
    method: 'getBoardByFilterId',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<BoardFilter>> = {
        url: `/rest/agile/1.0/board/filter/${parameters.filterId}`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageBoardFilterSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the board for the given board ID. This board will only be returned if the user has permission to view it.
 * Admins without the view permission will see the board as a private one, so will see only a subset of the board's data
 * (board location for instance).
 */
export async function getBoard(client: Client, parameters: GetBoard, options?: RequestOptions): Promise<Board> {
  const config: SendRequestOptions<Board> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}`,
    method: 'GET',
    schema: BoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Deletes the board. Admin without the view permission can still remove the board. */
export async function deleteBoard(client: Client, parameters: DeleteBoard, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns all issues from the board's backlog, for the given board ID. Result pagination is token based, using
 * `nextPageToken` and `maxResults`. This only includes issues that the user has permission to view. Note, if the user
 * does not have permission to view the board, no issues will be returned at all. The backlog contains incomplete issues
 * that are not assigned to any future or active sprint. Issues returned from this resource include Software project
 * fields, like sprint, closedSprints, flagged, and epic. By default, the returned issues are ordered by rank.
 */
export function getIssuesForBacklog<
  const F extends IssueSelection = undefined,
  const E extends IssueSelection = undefined,
>(
  client: Client,
  parameters: SelectParameters<GetIssuesForBacklog, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SoftwareIssueResults, F, E>, 'issues'>;
export function getIssuesForBacklog(
  client: Client,
  parameters: GetIssuesForBacklog,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'>;
export function getIssuesForBacklog(
  client: Client,
  parameters: GetIssuesForBacklog,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'> {
  return requestPages({
    method: 'getIssuesForBacklog',
    initial: parameters,
    key: 'issues',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SoftwareIssueResults> = {
        url: `/rest/software/1.0/board/${parameters.boardId}/backlog`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
          reconcileIssues: parameters.reconcileIssues,
          jql: await resolveJql(client, parameters.jql),
          validateQuery: parameters.validateQuery,
          fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
        },
        schema: SoftwareIssueResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the approximate count of all issues from the board's backlog, for the given board ID. This is equivalent to
 * counting the issues on all pages returned by [Get issues for backlog
 * enhanced](https://developer.atlassian.com/cloud/jira/software/rest/api-group-board/#api-rest-software-1-0-board-boardid-backlog-get).
 * Recent updates might not be immediately visible in the returned output. This only includes issues that the user has
 * permission to view.
 */
export async function getApproximateIssueCountForBacklog(
  client: Client,
  parameters: GetApproximateIssueCountForBacklog,
  options?: RequestOptions,
): Promise<IssueCount> {
  const config: SendRequestOptions<IssueCount> = {
    url: `/rest/software/1.0/board/${parameters.boardId}/backlog/approximate-count`,
    method: 'GET',
    searchParams: {
      jql: await resolveJql(client, parameters.jql),
    },
    schema: IssueCountSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get the board configuration. The response contains the following fields:
 *
 * - `id` - ID of the board.
 * - `name` - Name of the board.
 * - `filter` - Reference to the filter used by the given board.
 * - `location` - Reference to the container that the board is located in. Includes the container type (Valid values:
 *   project, user).
 * - `subQuery` (Kanban only) - JQL subquery used by the given board.
 * - `columnConfig` - The column configuration lists the columns for the board, in the order defined in the column
 *   configuration. For each column, it shows the issue status mapping as well as the constraint type (Valid values:
 *   none, issueCount, issueCountExclSubs) for the min/max number of issues. Note, the last column with statuses mapped
 *   to it is treated as the "Done" column, which means that issues in that column will be marked as already completed.
 * - `estimation` (Scrum only) - Contains information about type of estimation used for the board. Valid values: none,
 *   issueCount, field. If the estimation type is "field", the ID and display name of the field used for estimation is
 *   also returned. Note, estimates for an issue can be updated by a PUT /rest/api/3/issue/{issueIdOrKey} request,
 *   however the fields must be on the screen. "timeoriginalestimate" field will never be on the screen, so in order to
 *   update it "originalEstimate" in "timetracking" field should be updated.
 * - `ranking` - Contains information about custom field used for ranking in the given board.
 */
export async function getConfiguration(
  client: Client,
  parameters: GetConfigurationParameters,
  options?: RequestOptions,
): Promise<GetConfiguration> {
  const config: SendRequestOptions<GetConfiguration> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/configuration`,
    method: 'GET',
    schema: GetConfigurationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns all epics from the board, for the given board ID. This only includes epics that the user has permission to
 * view. Note, if the user does not have permission to view the board, no epics will be returned at all.
 */
export function getEpics(
  client: Client,
  parameters: GetEpicsParameters,
  options?: RequestOptions,
): PageRequest<GetEpics, 'values'> {
  return requestPages({
    method: 'getEpics',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<GetEpics> = {
        url: `/rest/agile/1.0/board/${parameters.boardId}/epic`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          done: parameters.done,
        },
        schema: GetEpicsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns all issues that do not belong to any epic on a board, for a given board ID. Result pagination is token based,
 * using `nextPageToken` and `maxResults`. This only includes issues that the user has permission to view. Note, if the
 * user does not have permission to view the board, no issues will be returned at all. Issues returned from this
 * resource include Software project fields, like sprint, closedSprints, flagged, and epic. By default, the returned
 * issues are ordered by rank.
 */
export function getIssuesWithoutEpicForBoard<
  const F extends IssueSelection = undefined,
  const E extends IssueSelection = undefined,
>(
  client: Client,
  parameters: SelectParameters<GetIssuesWithoutEpicForBoard, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SoftwareIssueResults, F, E>, 'issues'>;
export function getIssuesWithoutEpicForBoard(
  client: Client,
  parameters: GetIssuesWithoutEpicForBoard,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'>;
export function getIssuesWithoutEpicForBoard(
  client: Client,
  parameters: GetIssuesWithoutEpicForBoard,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'> {
  return requestPages({
    method: 'getIssuesWithoutEpicForBoard',
    initial: parameters,
    key: 'issues',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SoftwareIssueResults> = {
        url: `/rest/software/1.0/board/${parameters.boardId}/epic/none/issue`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
          reconcileIssues: parameters.reconcileIssues,
          jql: await resolveJql(client, parameters.jql),
          validateQuery: parameters.validateQuery,
          fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
        },
        schema: SoftwareIssueResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns all issues that belong to an epic on the board, for the given epic ID and the board ID. Result pagination is
 * token based, using `nextPageToken` and `maxResults`. This only includes issues that the user has permission to view.
 * Note, if the user does not have permission to view the board, no issues will be returned at all. Issues returned from
 * this resource include Software project fields, like sprint, closedSprints, flagged, and epic. By default, the
 * returned issues are ordered by rank.
 */
export function getBoardIssuesForEpic<
  const F extends IssueSelection = undefined,
  const E extends IssueSelection = undefined,
>(
  client: Client,
  parameters: SelectParameters<GetBoardIssuesForEpic, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SoftwareIssueResults, F, E>, 'issues'>;
export function getBoardIssuesForEpic(
  client: Client,
  parameters: GetBoardIssuesForEpic,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'>;
export function getBoardIssuesForEpic(
  client: Client,
  parameters: GetBoardIssuesForEpic,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'> {
  return requestPages({
    method: 'getBoardIssuesForEpic',
    initial: parameters,
    key: 'issues',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SoftwareIssueResults> = {
        url: `/rest/software/1.0/board/${parameters.boardId}/epic/${parameters.epicId}/issue`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
          reconcileIssues: parameters.reconcileIssues,
          jql: await resolveJql(client, parameters.jql),
          validateQuery: parameters.validateQuery,
          fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
        },
        schema: SoftwareIssueResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

export async function getFeaturesForBoard(
  client: Client,
  parameters: GetFeaturesForBoardParameters,
  options?: RequestOptions,
): Promise<GetFeaturesForBoard> {
  const config: SendRequestOptions<GetFeaturesForBoard> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/features`,
    method: 'GET',
    schema: GetFeaturesForBoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function toggleFeatures(
  client: Client,
  parameters: ToggleFeaturesParameters,
  options?: RequestOptions,
): Promise<ToggleFeatures> {
  const config: SendRequestOptions<ToggleFeatures> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/features`,
    method: 'PUT',
    body: parameters.body,
    schema: ToggleFeaturesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Move issues from the backog to the board (if they are already in the backlog of that board). This operation either
 * moves an issue(s) onto a board from the backlog (by adding it to the issueList for the board) Or transitions the
 * issue(s) to the first column for a kanban board with backlog. At most 50 issues may be moved at once.
 */
export async function moveIssuesToBoard(
  client: Client,
  parameters: MoveIssuesToBoardParameters,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<MoveIssuesToBoard> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/issue`,
    method: 'POST',
    body: {
      issues: parameters.issues,
      rankAfterIssue: parameters.rankAfterIssue,
      rankBeforeIssue: parameters.rankBeforeIssue,
      rankCustomFieldId: parameters.rankCustomFieldId,
    },
    schema: MoveIssuesToBoardSchema,
    signal: options?.signal,
  };

  return (await client.sendRequest(config)) as unknown as void;
}

/**
 * Returns all issues from a board, for a given board ID. Result pagination is token based, using `nextPageToken` and
 * `maxResults`. This only includes issues that the user has permission to view. Note, if the user does not have
 * permission to view the board, no issues will be returned at all. An issue belongs to the board if its status is
 * mapped to the board's column. Epic issues do not belong to scrum boards. Issues returned from this resource include
 * Software project fields, like sprint, closedSprints, flagged, and epic. By default, the returned issues are ordered
 * by rank.
 */
export function getIssuesForBoard<
  const F extends IssueSelection = undefined,
  const E extends IssueSelection = undefined,
>(
  client: Client,
  parameters: SelectParameters<GetIssuesForBoard, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SoftwareIssueResults, F, E>, 'issues'>;
export function getIssuesForBoard(
  client: Client,
  parameters: GetIssuesForBoard,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'>;
export function getIssuesForBoard(
  client: Client,
  parameters: GetIssuesForBoard,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'> {
  return requestPages({
    method: 'getIssuesForBoard',
    initial: parameters,
    key: 'issues',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SoftwareIssueResults> = {
        url: `/rest/software/1.0/board/${parameters.boardId}/issue`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
          reconcileIssues: parameters.reconcileIssues,
          jql: await resolveJql(client, parameters.jql),
          validateQuery: parameters.validateQuery,
          fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
        },
        schema: SoftwareIssueResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the approximate count of all issues from a board, for a given board ID. This is equivalent to counting the
 * issues on all pages returned by [Get issues for board
 * enhanced](https://developer.atlassian.com/cloud/jira/software/rest/api-group-board/#api-rest-software-1-0-board-boardid-issue-get).
 * Recent updates might not be immediately visible in the returned output. This only includes issues that the user has
 * permission to view.
 */
export async function getApproximateIssueCountForBoard(
  client: Client,
  parameters: GetApproximateIssueCountForBoard,
  options?: RequestOptions,
): Promise<IssueCount> {
  const config: SendRequestOptions<IssueCount> = {
    url: `/rest/software/1.0/board/${parameters.boardId}/issue/approximate-count`,
    method: 'GET',
    searchParams: {
      jql: await resolveJql(client, parameters.jql),
    },
    schema: IssueCountSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns all projects that are associated with the board, for the given board ID. If the user does not have permission
 * to view the board, no projects will be returned at all. Returned projects are ordered by the name.
 *
 * A project is associated with a board if the board filter contains reference the project or there is an issue from the
 * project that belongs to the board.
 *
 * The board filter contains reference the project only if JQL query guarantees that returned issues will be returned
 * from the project set defined in JQL. For instance the query `project in (ABC, BCD) AND reporter = admin` have
 * reference to ABC and BCD projects but query `project in (ABC, BCD) OR reporter = admin` doesn't have reference to any
 * project.
 *
 * An issue belongs to the board if its status is mapped to the board's column. Epic issues do not belongs to the scrum
 * boards.
 */
export function getProjects(
  client: Client,
  parameters: GetProjectsParameters,
  options?: RequestOptions,
): PageRequest<GetProjects, 'values'> {
  return requestPages({
    method: 'getProjects',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<GetProjects> = {
        url: `/rest/agile/1.0/board/${parameters.boardId}/project`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: GetProjectsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns all projects that are statically associated with the board, for the given board ID. Returned projects are
 * ordered by the name.
 *
 * A project is associated with a board if the board filter contains reference the project.
 *
 * The board filter contains reference the project only if JQL query guarantees that returned issues will be returned
 * from the project set defined in JQL. For instance the query `project in (ABC, BCD) AND reporter = admin` have
 * reference to ABC and BCD projects but query `project in (ABC, BCD) OR reporter = admin` doesn't have reference to any
 * project.
 */
export async function getProjectsFull(
  client: Client,
  parameters: GetProjectsFullParameters,
  options?: RequestOptions,
): Promise<GetProjectsFull> {
  const config: SendRequestOptions<GetProjectsFull> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/project/full`,
    method: 'GET',
    schema: GetProjectsFullSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the keys of all properties for the board identified by the id. The user who retrieves the property keys is
 * required to have permissions to view the board.
 */
export function getBoardPropertyKeys(
  client: Client,
  parameters: GetBoardPropertyKeys,
  options?: RequestOptions,
): PageRequest<PropertyKeys, 'keys'> {
  return requestPages({
    method: 'getBoardPropertyKeys',
    initial: parameters,
    key: 'keys',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PropertyKeys> = {
        url: `/rest/agile/1.0/board/${parameters.boardId}/properties`,
        method: 'GET',
        schema: PropertyKeysSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the value of the property with a given key from the board identified by the provided id. The user who
 * retrieves the property is required to have permissions to view the board.
 */
export async function getBoardProperty(
  client: Client,
  parameters: GetBoardProperty,
  options?: RequestOptions,
): Promise<EntityProperty> {
  const config: SendRequestOptions<EntityProperty> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/properties/${parameters.propertyKey}`,
    method: 'GET',
    schema: EntityPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the value of the specified board's property.
 *
 * You can use this resource to store a custom data against the board identified by the id. The user who stores the data
 * is required to have permissions to modify the board.
 */
export async function setBoardProperty(
  client: Client,
  parameters: SetBoardProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/properties/${parameters.propertyKey}`,
    method: 'PUT',
    body: parameters.propertyValue,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes the property from the board identified by the id. Ths user removing the property is required to have
 * permissions to modify the board.
 */
export async function deleteBoardProperty(
  client: Client,
  parameters: DeleteBoardProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/properties/${parameters.propertyKey}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns all quick filters from a board, for a given board ID. */
export function getAllQuickFilters(
  client: Client,
  parameters: GetAllQuickFilters,
  options?: RequestOptions,
): PageRequest<Page<QuickFilter>, 'values'> {
  return requestPages({
    method: 'getAllQuickFilters',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<QuickFilter>> = {
        url: `/rest/agile/1.0/board/${parameters.boardId}/quickfilter`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
        },
        schema: PageQuickFilterSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the quick filter for a given quick filter ID. The quick filter will only be returned if the user can view the
 * board that the quick filter belongs to.
 */
export async function getQuickFilter(
  client: Client,
  parameters: GetQuickFilter,
  options?: RequestOptions,
): Promise<QuickFilter> {
  const config: SendRequestOptions<QuickFilter> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/quickfilter/${parameters.quickFilterId}`,
    method: 'GET',
    schema: QuickFilterSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function getReportsForBoard(
  client: Client,
  parameters: GetReportsForBoardParameters,
  options?: RequestOptions,
): Promise<GetReportsForBoard> {
  const config: SendRequestOptions<GetReportsForBoard> = {
    url: `/rest/agile/1.0/board/${parameters.boardId}/reports`,
    method: 'GET',
    schema: GetReportsForBoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns all sprints from a board, for a given board ID. This only includes sprints that the user has permission to
 * view.
 */
export function getAllSprints(
  client: Client,
  parameters: GetAllSprintsParameters,
  options?: RequestOptions,
): PageRequest<GetAllSprints, 'values'> {
  return requestPages({
    method: 'getAllSprints',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<GetAllSprints> = {
        url: `/rest/agile/1.0/board/${parameters.boardId}/sprint`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          state: parameters.state,
        },
        schema: GetAllSprintsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Get all issues you have access to that belong to the sprint from the board. Result pagination is token-based, using
 * `nextPageToken` and `maxResults`. This only includes issues that the user has permission to view. Note, if the user
 * does not have permission to view the board, no issues will be returned at all. Issues returned from this resource
 * contains additional fields like: sprint, closedSprints, flagged, and epic. Issues are returned ordered by rank. JQL
 * order has higher priority than default rank.
 */
export function getBoardIssuesForSprint<
  const F extends IssueSelection = undefined,
  const E extends IssueSelection = undefined,
>(
  client: Client,
  parameters: SelectParameters<GetBoardIssuesForSprint, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SoftwareIssueResults, F, E>, 'issues'>;
export function getBoardIssuesForSprint(
  client: Client,
  parameters: GetBoardIssuesForSprint,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'>;
export function getBoardIssuesForSprint(
  client: Client,
  parameters: GetBoardIssuesForSprint,
  options?: RequestOptions,
): PageRequest<SoftwareIssueResults, 'issues'> {
  return requestPages({
    method: 'getBoardIssuesForSprint',
    initial: parameters,
    key: 'issues',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SoftwareIssueResults> = {
        url: `/rest/software/1.0/board/${parameters.boardId}/sprint/${parameters.sprintId}/issue`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
          reconcileIssues: parameters.reconcileIssues,
          jql: await resolveJql(client, parameters.jql),
          validateQuery: parameters.validateQuery,
          fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
        },
        schema: SoftwareIssueResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns all versions from a board, for a given board ID. This only includes versions that the user has permission to
 * view. Note, if the user does not have permission to view the board, no versions will be returned at all. Returned
 * versions are ordered by the name of the project from which they belong and then by sequence defined by user.
 */
export function getAllVersions(
  client: Client,
  parameters: GetAllVersionsParameters,
  options?: RequestOptions,
): PageRequest<GetAllVersions, 'values'> {
  return requestPages({
    method: 'getAllVersions',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<GetAllVersions> = {
        url: `/rest/agile/1.0/board/${parameters.boardId}/version`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          released: parameters.released,
        },
        schema: GetAllVersionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

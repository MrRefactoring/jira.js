import { z } from 'zod';
import { openEnum, JqlInputSchema } from '#/core';

export const SearchIssuesSchema = z.object({
  /**
   * A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a
   * bounded query. A bounded query is a query with a search restriction.
   *
   * - Example of an unbounded query: `order by key desc`.
   * - Example of a bounded query: `assignee = currentUser() order by key`.
   *
   * Additionally, `orderBy` clause can contain a maximum of 7 fields.
   */
  jql: JqlInputSchema.optional(),
  /**
   * The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the
   * `nextPageToken` to fetch the next page of issues.
   *
   * Note: The `nextPageToken` field is **not included** in the response for the last page, indicating there is no next
   * page.
   */
  nextPageToken: z.string().optional(),
  /**
   * The maximum number of items to return per page. To manage page size, API may return fewer items per page where a
   * large number of fields or properties are requested. The greatest number of items returned per page is achieved when
   * requesting `id` or `key` only. It returns max 5000 issues.
   */
  maxResults: z.number().optional(),
  /**
   * A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a
   * comma-separated list. Expand options include:
   *
   * - `*all` Returns all fields.
   * - `*navigable` Returns navigable fields.
   * - `id` Returns only issue IDs.
   * - Any issue field, prefixed with a minus to exclude.
   *
   * The default is `id`.
   *
   * Examples:
   *
   * - `summary,comment` Returns only the summary and comments fields only.
   * - `-description` Returns all navigable (default) fields except description.
   * - `*all,-comment` Returns all fields except comments.
   *
   * Multiple `fields` parameters can be included in a request.
   *
   * Note: By default, this resource returns IDs only. This differs from [GET
   * issue](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueIdOrKey-get)
   * where the default is all fields.
   */
  fields: z.union([z.array(z.string()).optional(), z.string()]).optional(),
  /**
   * Use [expand](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#expansion) to include additional
   * information about issues in the response. Note that, unlike the majority of instances where `expand` is specified,
   * `expand` is defined as a comma-delimited string of values. The expand options are:
   *
   * - `renderedFields` Returns field values rendered in HTML format.
   * - `names` Returns the display name of each field.
   * - `schema` Returns the schema describing a field type.
   * - `transitions` Returns all possible transitions for the issue.
   * - `operations` Returns all possible operations for the issue.
   * - `editmeta` Returns information about how each field can be edited.
   * - `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.
   * - `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each
   *   version of a field's value, with the highest numbered item representing the most recent version.
   *
   * Examples: `"names,changelog"` Returns the display name of each field as well as a list of recent updates to an
   * issue.
   */
  expand: z
    .union([
      openEnum([
        'renderedFields',
        'names',
        'schema',
        'transitions',
        'operations',
        'editmeta',
        'changelog',
        'versionedRepresentations',
      ]),
      z.array(
        openEnum([
          'renderedFields',
          'names',
          'schema',
          'transitions',
          'operations',
          'editmeta',
          'changelog',
          'versionedRepresentations',
        ]),
      ),
    ])
    .optional(),
  /** A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list. */
  properties: z.union([z.array(z.string()).optional(), z.string()]).optional(),
  /** Reference fields by their key (rather than ID). The default is `false`. */
  fieldsByKeys: z.boolean().optional(),
  /** Fail this request early if we can't retrieve all field data. */
  failFast: z.boolean().optional(),
  /**
   * Strong consistency issue ids to be reconciled with search results. Accepts max 50 ids. This list of ids should be
   * consistent with each paginated request across different pages.
   */
  reconcileIssues: z.array(z.number()).optional(),
  /**
   * Whether to also return issues that belong to [archived
   * projects](https://support.atlassian.com/jira-cloud-administration/docs/archive-a-project/). Issues in archived
   * projects are excluded by default. Setting this to `true` returns them alongside issues from active projects; the
   * _Browse projects_ permission is still required on the archived project. The default is `false`.
   */
  includeArchivedProjects: z.boolean().optional(),
});

export type SearchIssues = z.input<typeof SearchIssuesSchema>;

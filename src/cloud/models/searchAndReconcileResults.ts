import { z } from 'zod';
import { apiObject } from '#/core';
import { IssueSchema, type Issue, type IssueInput } from './issue';
import { JsonTypeSchema } from './jsonType';
import { SearchWarningSchema } from './searchWarning';

/** The result of a JQL search with issues reconsilation. */
export const SearchAndReconcileResultsSchema = apiObject({
  /** Indicates whether this is the last page of the paginated response. */
  isLast: z.boolean().optional(),
  /** The list of issues found by the search or reconsiliation. */
  issues: z.array(IssueSchema as z.ZodType<Issue, IssueInput>).optional(),
  /** The ID and name of each field in the search results. */
  names: z.record(z.string(), z.string()).optional(),
  /**
   * Continuation token to fetch the next page. If this result represents the last or the only page this token will be
   * null. This token will expire in 7 days.
   */
  nextPageToken: z.string().nullish(),
  /** The schema describing the field types in the search results. */
  schema: z.record(z.string(), JsonTypeSchema).optional(),
  /**
   * Experimental. Warnings generated during the search, e.g. when a JQL clause exceeded its argument limit or when the
   * result set was truncated due to an ingestion limit. This field is currently rolling out behind a feature flag and
   * may be absent, empty, or change shape without notice until generally available.
   *
   * @experimental
   */
  warnings: z.array(SearchWarningSchema).optional(),
});

export type SearchAndReconcileResults = z.infer<typeof SearchAndReconcileResultsSchema> & {
  /**
   * Experimental. Warnings generated during the search, e.g. when a JQL clause exceeded its argument limit or when the
   * result set was truncated due to an ingestion limit. This field is currently rolling out behind a feature flag and
   * may be absent, empty, or change shape without notice until generally available.
   *
   * @experimental
   */
  warnings?: z.infer<typeof SearchAndReconcileResultsSchema>['warnings'];
};

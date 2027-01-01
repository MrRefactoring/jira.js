import { resolveJql } from '#/core/customFields';
import type { IssueSelection, SelectParameters, SelectedPage } from '#/core/issueSelection';
import { type PageRequest, requestPages } from '#/core/pageRequest';
import { SearchResultsSchema, type SearchResults } from '../models/searchResults';
import { ResponseValueSchema, type ResponseValue } from '../models/responseValue';
import type { Search } from '../parameters/search';
import type { SearchUsingSearchRequest } from '../parameters/searchUsingSearchRequest';
import { type Client, type RequestOptions, type SendRequestOptions } from '#/core';

/**
 * Searches for issues using JQL. Sorting the jql parameter is a full
 * [JQL](http://confluence.atlassian.com/display/JIRA/Advanced+Searching) expression, and includes an ORDER BY clause.
 * The fields param (which can be specified multiple times) gives a comma-separated list of fields to include in the
 * response. This can be used to retrieve a subset of fields. A particular field can be excluded by prefixing it with a
 * minus. By default, only navigable (*navigable) fields are returned in this search resource. Note: the default is
 * different in the get-issue resource -- the default there all fields (*all). *all - include all fields *navigable -
 * include just navigable fields summary,comment - include just the summary and comments -description - include
 * navigable fields except the description (the default is *navigable for search) *all,-comment - include everything
 * except comments GET vs POST: If the JQL query is too large to be encoded as a query param you should instead POST to
 * this resource. Expanding Issues in the Search Result: It is possible to expand the issues returned by directly
 * specifying the expansion on the expand parameter passed in to this resources. For instance, to expand the changelog
 * for all the issues on the search result, it is necessary to specify changelog as one of the values to expand.
 */
export function search<const F extends IssueSelection = undefined, const E extends IssueSelection = undefined>(
  client: Client,
  parameters: SelectParameters<Search, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SearchResults, F, E>, 'issues'>;
export function search(
  client: Client,
  parameters?: Search,
  options?: RequestOptions,
): PageRequest<SearchResults, 'issues'>;
export function search(
  client: Client,
  parameters?: Search,
  options?: RequestOptions,
): PageRequest<SearchResults, 'issues'> {
  return requestPages({
    method: 'search',
    initial: parameters,
    key: 'issues',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SearchResults> = {
        url: '/rest/api/2/search',
        method: 'GET',
        searchParams: {
          expand: parameters?.expand,
          jql: await resolveJql(client, parameters?.jql),
          maxResults: parameters?.maxResults,
          validateQuery: parameters?.validateQuery,
          fields: Array.isArray(parameters?.fields) ? parameters.fields.join(',') : parameters?.fields,
          startAt: parameters?.startAt,
        },
        schema: SearchResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Performs a search using JQL. */
export function searchUsingSearchRequest<
  const F extends IssueSelection = undefined,
  const E extends IssueSelection = undefined,
>(
  client: Client,
  parameters: SelectParameters<SearchUsingSearchRequest, F, E>,
  options?: RequestOptions,
): PageRequest<SelectedPage<SearchResults, F, E>, 'issues'>;
export function searchUsingSearchRequest(
  client: Client,
  parameters: SearchUsingSearchRequest,
  options?: RequestOptions,
): PageRequest<SearchResults, 'issues'>;
export function searchUsingSearchRequest(
  client: Client,
  parameters: SearchUsingSearchRequest,
  options?: RequestOptions,
): PageRequest<SearchResults, 'issues'> {
  return requestPages({
    method: 'searchUsingSearchRequest',
    initial: parameters,
    key: 'issues',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<SearchResults> = {
        url: '/rest/api/2/search',
        method: 'POST',
        body: {
          expand: parameters.expand,
          fields: parameters.fields,
          jql: await resolveJql(client, parameters.jql),
          maxResults: parameters.maxResults,
          startAt: parameters.startAt,
          validateQuery: parameters.validateQuery,
        },
        schema: SearchResultsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Available since Jira Data Center 11.3. */
export async function getError(client: Client, options?: RequestOptions): Promise<ResponseValue | undefined> {
  const config: SendRequestOptions<ResponseValue> = {
    url: '/rest/api/2/search/error/lookup',
    method: 'GET',
    schema: ResponseValueSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

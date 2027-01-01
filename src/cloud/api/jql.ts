import { type PageRequest, requestPages } from '#/core/pageRequest';
import { AuditPageSchema, type AuditPage } from '../models/auditPage';
import { JQLReferenceDataSchema, type JQLReferenceData } from '../models/jqlReferenceData';
import { AutoCompleteSuggestionsSchema, type AutoCompleteSuggestions } from '../models/autoCompleteSuggestions';
import { ParsedJqlQueriesSchema, type ParsedJqlQueries } from '../models/parsedJqlQueries';
import { ConvertedJQLQueriesSchema, type ConvertedJQLQueries } from '../models/convertedJQLQueries';
import { SanitizedJqlQueriesSchema, type SanitizedJqlQueries } from '../models/sanitizedJqlQueries';
import type { GetAuditEntries } from '../parameters/getAuditEntries';
import type { GetAutoCompletePost } from '../parameters/getAutoCompletePost';
import type { GetFieldAutoCompleteForQueryString } from '../parameters/getFieldAutoCompleteForQueryString';
import type { ParseJqlQueries } from '../parameters/parseJqlQueries';
import type { MigrateQueries } from '../parameters/migrateQueries';
import type { SanitiseJqlQueries } from '../parameters/sanitiseJqlQueries';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns JQL searches that need updating because Jira can no longer support them. Use the entries to find affected
 * saved filters and JQL used by apps, automations, scripts, or REST integrations.
 *
 * Entries are ordered by creation time, newest first, and retained for three days. Pass the `nextPageToken` returned in
 * a previous response to retrieve the next page. Results may be restricted to a user by external account ID.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ global permission.
 *
 * @experimental
 */
export function getAuditEntries(
  client: Client,
  parameters?: GetAuditEntries,
  options?: RequestOptions,
): PageRequest<AuditPage, 'entries'> {
  return requestPages({
    method: 'getAuditEntries',
    initial: parameters,
    key: 'entries',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<AuditPage> = {
        url: '/rest/api/3/invalid-jqls-access-log',
        method: 'GET',
        searchParams: {
          userAccountId: parameters?.userAccountId,
          nextPageToken: parameters?.nextPageToken,
          maxResults: parameters?.maxResults,
        },
        schema: AuditPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced
 * searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions
 * reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information
 * to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query
 * builder.
 *
 * To filter visible field details by project or collapse non-unique fields by field type then [Get field reference data
 * (POST)](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jql/#api-rest-api-3-jql-autocompletedata-post)
 * can be used.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export async function getAutoComplete(client: Client, options?: RequestOptions): Promise<JQLReferenceData> {
  const config: SendRequestOptions<JQLReferenceData> = {
    url: '/rest/api/3/jql/autocompletedata',
    method: 'GET',
    schema: JQLReferenceDataSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced
 * searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions
 * reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information
 * to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query
 * builder.
 *
 * This operation can filter the custom fields returned by project. Invalid project IDs in `projectIds` are ignored.
 * System fields are always returned.
 *
 * It can also return the collapsed field for custom fields. Collapsed fields enable searches to be performed across all
 * fields with the same name and of the same field type. For example, the collapsed field `Component -
 * Component[Dropdown]` enables dropdown fields `Component - cf[10061]` and `Component - cf[10062]` to be searched
 * simultaneously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export async function getAutoCompletePost(
  client: Client,
  parameters: GetAutoCompletePost,
  options?: RequestOptions,
): Promise<JQLReferenceData> {
  const config: SendRequestOptions<JQLReferenceData> = {
    url: '/rest/api/3/jql/autocompletedata',
    method: 'POST',
    body: {
      includeCollapsedFields: parameters.includeCollapsedFields,
      projectIds: parameters.projectIds,
    },
    schema: JQLReferenceDataSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the JQL search auto complete suggestions for a field.
 *
 * Suggestions can be obtained by providing:
 *
 * - `fieldName` to get a list of all values for the field.
 * - `fieldName` and `fieldValue` to get a list of values containing the text in `fieldValue`.
 * - `fieldName` and `predicateName` to get a list of all predicate values for the field.
 * - `fieldName`, `predicateName`, and `predicateValue` to get a list of predicate values containing the text in
 *   `predicateValue`.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export function getFieldAutoCompleteForQueryString(
  client: Client,
  parameters?: GetFieldAutoCompleteForQueryString,
  options?: RequestOptions,
): PageRequest<AutoCompleteSuggestions, 'results'> {
  return requestPages({
    method: 'getFieldAutoCompleteForQueryString',
    initial: parameters,
    key: 'results',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<AutoCompleteSuggestions> = {
        url: '/rest/api/3/jql/autocompletedata/suggestions',
        method: 'GET',
        searchParams: {
          fieldName: parameters?.fieldName,
          fieldValue: parameters?.fieldValue,
          predicateName: parameters?.predicateName,
          predicateValue: parameters?.predicateValue,
          maxResults: parameters?.maxResults,
        },
        schema: AutoCompleteSuggestionsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Parses and validates JQL queries.
 *
 * Validation is performed in context of the current user.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export async function parseJqlQueries(
  client: Client,
  parameters: ParseJqlQueries,
  options?: RequestOptions,
): Promise<ParsedJqlQueries> {
  const config: SendRequestOptions<ParsedJqlQueries> = {
    url: '/rest/api/3/jql/parse',
    method: 'POST',
    searchParams: {
      validation: parameters.validation,
    },
    body: {
      queries: parameters.queries,
    },
    schema: ParsedJqlQueriesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Converts one or more JQL queries with user identifiers (username or user key) to equivalent JQL queries with account
 * IDs.
 *
 * You may wish to use this operation if your system stores JQL queries and you want to make them GDPR-compliant. For
 * more information about GDPR-related changes, see the [migration
 * guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export async function migrateQueries(
  client: Client,
  parameters: MigrateQueries,
  options?: RequestOptions,
): Promise<ConvertedJQLQueries> {
  const config: SendRequestOptions<ConvertedJQLQueries> = {
    url: '/rest/api/3/jql/pdcleaner',
    method: 'POST',
    body: {
      queryStrings: parameters.queryStrings,
    },
    schema: ConvertedJQLQueriesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sanitizes one or more JQL queries by converting readable details into IDs where a user doesn't have permission to
 * view the entity.
 *
 * For example, if the query contains the clause _project = 'Secret project'_, and a user does not have browse
 * permission for the project "Secret project", the sanitized query replaces the clause with _project = 12345"_ (where
 * 12345 is the ID of the project). If a user has the required permission, the clause is not sanitized. If the account
 * ID is null, sanitizing is performed for an anonymous user.
 *
 * Note that sanitization doesn't make the queries GDPR-compliant, because it doesn't remove user identifiers (username
 * or user key). If you need to make queries GDPR-compliant, use [Convert user identifiers to account IDs in JQL
 * queries](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jql/#api-rest-api-3-jql-sanitize-post).
 *
 * Before sanitization each JQL query is parsed. The queries are returned in the same order that they were passed.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function sanitiseJqlQueries(
  client: Client,
  parameters: SanitiseJqlQueries,
  options?: RequestOptions,
): Promise<SanitizedJqlQueries> {
  const config: SendRequestOptions<SanitizedJqlQueries> = {
    url: '/rest/api/3/jql/sanitize',
    method: 'POST',
    body: {
      queries: parameters.queries,
    },
    schema: SanitizedJqlQueriesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

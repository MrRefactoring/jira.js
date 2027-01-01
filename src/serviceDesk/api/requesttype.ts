import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PagedRequestTypeSchema } from '../models/pagedRequestType';
import type { Page } from '../models/page';
import type { RequestType } from '../models/requestType';
import type { GetAllRequestTypes } from '../parameters/getAllRequestTypes';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * This method returns all customer request types used in the Jira Service Management instance, optionally filtered by a
 * query string.
 *
 * Use
 * [servicedeskapi/servicedesk/{serviceDeskId}/requesttype](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#api-servicedesk-serviceDeskId-requesttype-get)
 * to find the customer request types supported by a specific service desk.
 *
 * The returned list of customer request types can be filtered using the `searchQuery` parameter. The parameter is
 * matched against the customer request types' `name` or `description`. For example, searching for "Install", "Inst",
 * "Equi", or "Equipment" will match a customer request type with the _name_ "Equipment Installation Request".
 *
 * **Note:** This API by default will filter out request types hidden in the portal (i.e. request types without groups
 * and request types where a user doesn't have permission) when `searchQuery` is provided, unless
 * `includeHiddenRequestTypesInSearch` is set to true. Restricted request types will not be returned for those who
 * aren't admins.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Any
 *
 * @experimental
 */
export function getAllRequestTypes(
  client: Client,
  parameters?: GetAllRequestTypes,
  options?: RequestOptions,
): PageRequest<Page<RequestType>, 'values'> {
  return requestPages({
    method: 'getAllRequestTypes',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<RequestType>> = {
        url: '/rest/servicedeskapi/requesttype',
        method: 'GET',
        headers: {
          'X-ExperimentalApi': 'opt-in',
        },
        searchParams: {
          searchQuery: parameters?.searchQuery,
          serviceDeskId: parameters?.serviceDeskId,
          start: parameters?.start,
          limit: parameters?.limit,
          expand: parameters?.expand,
          includeHiddenRequestTypesInSearch: parameters?.includeHiddenRequestTypesInSearch,
          restrictionStatus: parameters?.restrictionStatus,
        },
        schema: PagedRequestTypeSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

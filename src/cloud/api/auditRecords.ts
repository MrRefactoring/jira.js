import { type PageRequest, requestPages } from '#/core/pageRequest';
import { AuditRecordsSchema, type AuditRecords } from '../models/auditRecords';
import type { GetAuditRecords } from '../parameters/getAuditRecords';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * **Deprecated:** The Jira Audit Records API is deprecated. Use the [Workspace Events
 * API](https://developer.atlassian.com/cloud/admin/audit-log/rest/intro/) for new integrations and migrate existing
 * integrations to it. See the [deprecation
 * notice](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3711) for details. Deprecation does not
 * mean immediate removal; no removal date has been announced.
 *
 * Returns a list of audit records. The list can be filtered to include items:
 *
 * - Where each item in `filter` has at least one match in any of these fields:
 *
 *   - `summary`
 *   - `category`
 *   - `eventSource`
 *   - `objectItem.name` If the object is a user, account ID is available to filter.
 *   - `objectItem.parentName`
 *   - `objectItem.typeName`
 *   - `changedValues.changedFrom`
 *   - `changedValues.changedTo`
 *   - `remoteAddress`
 *
 *   For example, if `filter` contains _man ed_, an audit record containing `summary": "User added to group"` and
 *   `"category": "group management"` is returned.
 * - Created on or after a date and time.
 * - Created or or before a date and time.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @deprecated Use the Workspace Events API instead. See
 *   https://developer.atlassian.com/cloud/admin/audit-log/rest/intro/.
 */
export function getAuditRecords(
  client: Client,
  parameters?: GetAuditRecords,
  options?: RequestOptions,
): PageRequest<AuditRecords, 'records'> {
  return requestPages({
    method: 'getAuditRecords',
    initial: parameters,
    key: 'records',
    strategy: 'offset',
    fetchPage: async parameters => {
      const config: SendRequestOptions<AuditRecords> = {
        url: '/rest/api/3/auditing/record',
        method: 'GET',
        searchParams: {
          offset: parameters?.offset,
          limit: parameters?.limit,
          filter: parameters?.filter,
          from: parameters?.from,
          to: parameters?.to,
        },
        schema: AuditRecordsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

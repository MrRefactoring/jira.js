import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PagedServiceDeskSchema } from '../models/pagedServiceDesk';
import type { Page } from '../models/page';
import { ServiceDeskSchema, type ServiceDesk } from '../models/serviceDesk';
import { AttachTemporaryFileSchema, type AttachTemporaryFile } from '../models/attachTemporaryFile';
import { PagedUserSchema } from '../models/pagedUser';
import type { User } from '../models/user';
import { PagedArticleSchema } from '../models/pagedArticle';
import type { Article } from '../models/article';
import { PagedQueueSchema } from '../models/pagedQueue';
import { QueueSchema, type Queue } from '../models/queue';
import { PagedIssueSchema } from '../models/pagedIssue';
import type { Issue } from '../models/issue';
import { PagedRequestTypeSchema } from '../models/pagedRequestType';
import { RequestTypeSchema, type RequestType } from '../models/requestType';
import {
  RequestTypePermissionCheckResponseSchema,
  type RequestTypePermissionCheckResponse,
} from '../models/requestTypePermissionCheckResponse';
import { CustomerRequestCreateMetaSchema, type CustomerRequestCreateMeta } from '../models/customerRequestCreateMeta';
import { PropertyKeysSchema, type PropertyKeys } from '../models/propertyKeys';
import { EntityPropertySchema, type EntityProperty } from '../models/entityProperty';
import { PagedRequestTypeGroupSchema } from '../models/pagedRequestTypeGroup';
import type { RequestTypeGroup } from '../models/requestTypeGroup';
import type { GetServiceDesks } from '../parameters/getServiceDesks';
import type { GetServiceDeskById } from '../parameters/getServiceDeskById';
import type { AttachTemporaryFile as AttachTemporaryFileParameters } from '../parameters/attachTemporaryFile';
import type { GetCustomers } from '../parameters/getCustomers';
import type { AddCustomers } from '../parameters/addCustomers';
import type { RemoveCustomers } from '../parameters/removeCustomers';
import type { InviteCustomer } from '../parameters/inviteCustomer';
import type { AddCustomersSkippingPermissionCheck } from '../parameters/addCustomersSkippingPermissionCheck';
import type { GetServiceDeskArticles } from '../parameters/getServiceDeskArticles';
import type { GetQueues } from '../parameters/getQueues';
import type { GetQueue } from '../parameters/getQueue';
import type { GetIssuesInQueue } from '../parameters/getIssuesInQueue';
import type { GetRequestTypes } from '../parameters/getRequestTypes';
import type { CreateRequestType } from '../parameters/createRequestType';
import type { CheckRequestTypePermissions } from '../parameters/checkRequestTypePermissions';
import type { GetRequestTypeById } from '../parameters/getRequestTypeById';
import type { DeleteRequestType } from '../parameters/deleteRequestType';
import type { GetRequestTypeFields } from '../parameters/getRequestTypeFields';
import type { GetRequestTypePropertyKeys } from '../parameters/getRequestTypePropertyKeys';
import type { GetRequestTypeProperty } from '../parameters/getRequestTypeProperty';
import type { SetRequestTypeProperty } from '../parameters/setRequestTypeProperty';
import type { DeleteRequestTypeProperty } from '../parameters/deleteRequestTypeProperty';
import type { GetRequestTypeGroups } from '../parameters/getRequestTypeGroups';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * This method returns all the service desks in the Jira Service Management instance that the user has permission to
 * access. Use this method where you need a list of service desks or need to locate a service desk by name or keyword.
 *
 * **Note:** This method will be slow if the instance has hundreds of service desks. If you want to fetch a single
 * service desk by its ID, use
 * [/rest/servicedeskapi/servicedesk/{serviceDeskId}](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#api-rest-servicedeskapi-servicedesk-servicedeskid-get)
 * instead.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Any
 */
export function getServiceDesks(
  client: Client,
  parameters?: GetServiceDesks,
  options?: RequestOptions,
): PageRequest<Page<ServiceDesk>, 'values'> {
  return requestPages({
    method: 'getServiceDesks',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<ServiceDesk>> = {
        url: '/rest/servicedeskapi/servicedesk',
        method: 'GET',
        searchParams: {
          start: parameters?.start,
          limit: parameters?.limit,
        },
        schema: PagedServiceDeskSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * This method returns a service desk. Use this method to get service desk details whenever your application component
 * is passed a service desk ID but needs to display other service desk details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to access the Service Desk. For example, being the Service Desk's Administrator or one of its Agents or
 * Users.
 */
export async function getServiceDeskById(
  client: Client,
  parameters: GetServiceDeskById,
  options?: RequestOptions,
): Promise<ServiceDesk> {
  const config: SendRequestOptions<ServiceDesk> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}`,
    method: 'GET',
    schema: ServiceDeskSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method adds one or more temporary attachments to a service desk, which can then be permanently attached to a
 * customer request using
 * [servicedeskapi/request/{issueIdOrKey}/attachment](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#api-request-issueIdOrKey-attachment-post).
 *
 * **Note**: It is possible for a service desk administrator to turn off the ability to add attachments to a service
 * desk.
 *
 * This method expects a multipart request. The media-type multipart/form-data is defined in RFC 1867. Most client
 * libraries have classes that make dealing with multipart posts simple. For instance, in Java the Apache HTTP
 * Components library provides
 * [MultiPartEntity](http://hc.apache.org/httpcomponents-client-ga/httpmime/apidocs/org/apache/http/entity/mime/MultipartEntity.html).
 *
 * Because this method accepts multipart/form-data, it has XSRF protection on it. This means you must submit a header of
 * X-Atlassian-Token: no-check with the request or it will be blocked.
 *
 * The name of the multipart/form-data parameter that contains the attachments must be `file`.
 *
 * For example, to upload a file called `myfile.txt` in the Service Desk with ID 10001 use
 *
 *     curl -D- -u customer:customer -X POST -H "X-ExperimentalApi: opt-in" -H "X-Atlassian-Token: no-check" -F "file=@myfile.txt" https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/10001/attachTemporaryFile
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to add attachments in this Service Desk.
 */
export async function attachTemporaryFile(
  client: Client,
  parameters: AttachTemporaryFileParameters,
  options?: RequestOptions,
): Promise<AttachTemporaryFile> {
  const config: SendRequestOptions<AttachTemporaryFile> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/attachTemporaryFile`,
    method: 'POST',
    body: parameters.body,
    schema: AttachTemporaryFileSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method returns a list of the customers on a service desk.
 *
 * The returned list of customers can be filtered using the `query` parameter. The parameter is matched against
 * customers' `displayName`, `name`, or `email`. For example, searching for "John", "Jo", "Smi", or "Smith" will match a
 * user with display name "John Smith".
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to view this Service Desk's customers.
 *
 * @experimental
 */
export function getCustomers(
  client: Client,
  parameters: GetCustomers,
  options?: RequestOptions,
): PageRequest<Page<User>, 'values'> {
  return requestPages({
    method: 'getCustomers',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<User>> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/customer`,
        method: 'GET',
        headers: {
          'X-ExperimentalApi': 'opt-in',
        },
        searchParams: {
          query: parameters.query,
          start: parameters.start,
          limit: parameters.limit,
        },
        schema: PagedUserSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Adds one or more customers to a service desk. If any of the passed customers are associated with the service desk, no
 * changes will be made for those customers and the resource returns a 204 success code.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Service
 * desk administrator
 */
export async function addCustomers(client: Client, parameters: AddCustomers, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/customer`,
    method: 'POST',
    body: {
      accountIds: parameters.accountIds,
      usernames: parameters.usernames,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method removes one or more customers from a service desk. The service desk must have closed access. If any of
 * the passed customers are not associated with the service desk, no changes will be made for those customers and the
 * resource returns a 204 success code.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Services
 * desk administrator
 *
 * @experimental
 */
export async function removeCustomers(
  client: Client,
  parameters: RemoveCustomers,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/customer`,
    method: 'DELETE',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    body: {
      accountIds: parameters.accountIds,
      usernames: parameters.usernames,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method invites a customer to a specified service desk by sending them an email invitation, creating a new
 * customer account if one does not already exist. The display name does not need to be unique. The record's
 * identifiers, `name` and `key`, are automatically generated from the request details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Jira
 * Administrator Global permission & Service desk administrator
 *
 * @experimental
 */
export async function inviteCustomer(
  client: Client,
  parameters: InviteCustomer,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/customer/invite`,
    method: 'POST',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    searchParams: {
      strictConflictStatusCode: parameters.strictConflictStatusCode,
    },
    body: {
      displayName: parameters.displayName,
      email: parameters.email,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Adds one or more customers to a service desk on behalf of jsd-nutmeg.
 *
 * This endpoint is restricted to jsd-nutmeg via ASAP authentication. It provides the same capability as the public
 * `POST /servicedeskapi/servicedesk/{serviceDeskId}/customer` endpoint, but does not require a User Context Token (UCT)
 * or Connect app user — authorization is enforced entirely via the ASAP token.
 *
 * No user permission checks are performed; `null` is passed as the acting user to bypass the permission check in the
 * underlying service.
 *
 * If any of the passed customers are already associated with the service desk, no changes will be made for those
 * customers and the resource returns a 204 success code.
 */
export async function addCustomersSkippingPermissionCheck(
  client: Client,
  parameters: AddCustomersSkippingPermissionCheck,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/customer/skip-permission-check`,
    method: 'POST',
    body: {
      accountIds: parameters.accountIds,
      usernames: parameters.usernames,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns articles which match the given query and belong to the knowledge base linked to the service desk.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to access the service desk.
 */
export function getServiceDeskArticles(
  client: Client,
  parameters: GetServiceDeskArticles,
  options?: RequestOptions,
): PageRequest<Page<Article>, 'values'> {
  return requestPages({
    method: 'getServiceDeskArticles',
    initial: parameters,
    key: 'values',
    strategy: 'articleCursor',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Article>> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/knowledgebase/article`,
        method: 'GET',
        searchParams: {
          query: parameters.query,
          highlight: parameters.highlight,
          start: parameters.start,
          limit: parameters.limit,
          cursor: parameters.cursor,
          prev: parameters.prev,
        },
        schema: PagedArticleSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * This method returns the queues in a service desk. To include a customer request count for each queue (in the
 * `issueCount` field) in the response, set the query parameter `includeCount` to true (its default is false).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: service
 * desk's Agent.
 */
export function getQueues(
  client: Client,
  parameters: GetQueues,
  options?: RequestOptions,
): PageRequest<Page<Queue>, 'values'> {
  return requestPages({
    method: 'getQueues',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Queue>> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/queue`,
        method: 'GET',
        searchParams: {
          includeCount: parameters.includeCount,
          start: parameters.start,
          limit: parameters.limit,
        },
        schema: PagedQueueSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * This method returns a specific queues in a service desk. To include a customer request count for the queue (in the
 * `issueCount` field) in the response, set the query parameter `includeCount` to true (its default is false).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: service
 * desk's Agent.
 */
export async function getQueue(client: Client, parameters: GetQueue, options?: RequestOptions): Promise<Queue> {
  const config: SendRequestOptions<Queue> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/queue/${parameters.queueId}`,
    method: 'GET',
    searchParams: {
      includeCount: parameters.includeCount,
    },
    schema: QueueSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method returns the customer requests in a queue. Only fields that the queue is configured to show are returned.
 * For example, if a queue is configured to show description and due date, then only those two fields are returned for
 * each customer request in the queue.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Service
 * desk's agent.
 */
export function getIssuesInQueue(
  client: Client,
  parameters: GetIssuesInQueue,
  options?: RequestOptions,
): PageRequest<Page<Issue>, 'values'> {
  return requestPages({
    method: 'getIssuesInQueue',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Issue>> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/queue/${parameters.queueId}/issue`,
        method: 'GET',
        searchParams: {
          start: parameters.start,
          limit: parameters.limit,
        },
        schema: PagedIssueSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * This method returns all customer request types from a service desk. There are two parameters for filtering the
 * returned list:
 *
 * - `groupId` which filters the results to items in the customer request type group.
 * - `searchQuery` which is matched against request types' `name` or `description`. For example, the strings "Install",
 *   "Inst", "Equi", or "Equipment" will match a request type with the _name_ "Equipment Installation Request".
 *
 * **Note:** This API by default will filter out request types hidden in the portal (i.e. request types without groups
 * and request types where a user doesn't have permission) when `searchQuery` is provided, unless
 * `includeHiddenRequestTypesInSearch` is set to true. Restricted request types will not be returned for those who
 * aren't admins.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to access the service desk.
 */
export function getRequestTypes(
  client: Client,
  parameters: GetRequestTypes,
  options?: RequestOptions,
): PageRequest<Page<RequestType>, 'values'> {
  return requestPages({
    method: 'getRequestTypes',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<RequestType>> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype`,
        method: 'GET',
        searchParams: {
          groupId: parameters.groupId,
          expand: parameters.expand,
          searchQuery: parameters.searchQuery,
          start: parameters.start,
          limit: parameters.limit,
          includeHiddenRequestTypesInSearch: parameters.includeHiddenRequestTypesInSearch,
          restrictionStatus: parameters.restrictionStatus,
        },
        schema: PagedRequestTypeSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * This method enables a customer request type to be added to a service desk based on an issue type. Note that not all
 * customer request type fields can be specified in the request and these fields are given the following default
 * values:
 *
 * - Request type icon is given the headset icon.
 * - Request type groups is left empty, which means this customer request type will not be visible on the [customer
 *   portal](https://confluence.atlassian.com/servicedeskcloud/configuring-the-customer-portal-732528918.html).
 * - Request type status mapping is left empty, so the request type has no custom status mapping but inherits the status
 *   map from the issue type upon which it is based.
 * - Request type field mapping is set to show the required fields as specified by the issue type used to create the
 *   customer request type.
 *
 * These fields can be updated by a service desk administrator using the **Request types** option in **Project
 * settings**.\
 * Request Types are created in next-gen projects by creating Issue Types. Please use the Jira Cloud Platform Create
 * issue type endpoint instead.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Service
 * desk's administrator
 *
 * @experimental
 */
export async function createRequestType(
  client: Client,
  parameters: CreateRequestType,
  options?: RequestOptions,
): Promise<RequestType> {
  const config: SendRequestOptions<RequestType> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype`,
    method: 'POST',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    body: {
      description: parameters.description,
      helpText: parameters.helpText,
      issueTypeId: parameters.issueTypeId,
      name: parameters.name,
    },
    schema: RequestTypeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns:
 *
 * - A list of request type IDs where the given user has permission to administer.
 * - A list of request type IDs where the given user has permission to submit the request.
 *
 * If no account ID is provided, the operation returns details for the logged in user.
 *
 * Note that:
 *
 * - Invalid request type IDs are ignored.
 * - A maximum of 50 request types can be checked.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required:**
 *
 * - _Administer Jira_ or _Project Administrator_ to check the permissions for other users.
 *
 * However, Connect apps can make a call from the app server to the product to obtain permission details for any user,
 * without admin permission. This Connect app ability doesn't apply to calls made using AP.request() in a browser.
 *
 * @experimental
 */
export async function checkRequestTypePermissions(
  client: Client,
  parameters: CheckRequestTypePermissions,
  options?: RequestOptions,
): Promise<RequestTypePermissionCheckResponse> {
  const config: SendRequestOptions<RequestTypePermissionCheckResponse> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/permissions/check`,
    method: 'POST',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    body: {
      accountId: parameters.accountId,
      permissions: parameters.permissions,
      requestTypeIds: parameters.requestTypeIds,
    },
    schema: RequestTypePermissionCheckResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method returns a customer request type from a service desk.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to access the service desk.
 */
export async function getRequestTypeById(
  client: Client,
  parameters: GetRequestTypeById,
  options?: RequestOptions,
): Promise<RequestType> {
  const config: SendRequestOptions<RequestType> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/${parameters.requestTypeId}`,
    method: 'GET',
    searchParams: {
      expand: parameters.expand,
    },
    schema: RequestTypeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method deletes a customer request type from a service desk, and removes it from all customer requests.\
 * This only supports classic projects.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Service
 * desk administrator.
 *
 * @experimental
 */
export async function deleteRequestType(
  client: Client,
  parameters: DeleteRequestType,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/${parameters.requestTypeId}`,
    method: 'DELETE',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method returns the fields for a service desk's customer request type.
 *
 * Also, the following information about the user's permissions for the request type is returned:
 *
 * - `canRaiseOnBehalfOf` returns `true` if the user has permission to raise customer requests on behalf of other
 *   customers. Otherwise, returns `false`.
 * - `canAddRequestParticipants` returns `true` if the user can add customer request participants. Otherwise, returns
 *   `false`.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to view the Service Desk. However, hidden fields would be visible to only Service desk's Administrator.
 */
export function getRequestTypeFields(
  client: Client,
  parameters: GetRequestTypeFields,
  options?: RequestOptions,
): PageRequest<CustomerRequestCreateMeta, 'requestTypeFields'> {
  return requestPages({
    method: 'getRequestTypeFields',
    initial: parameters,
    key: 'requestTypeFields',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<CustomerRequestCreateMeta> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/${parameters.requestTypeId}/field`,
        method: 'GET',
        searchParams: {
          expand: parameters.expand,
        },
        schema: CustomerRequestCreateMetaSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the keys of all properties for a request type.
 *
 * Properties for a Request Type in next-gen are stored as Issue Type properties and therefore the keys of all
 * properties for a request type are also available by calling the Jira Cloud Platform [Get issue type property
 * keys](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-get)
 * endpoint.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: The user
 * must have permission to view the request type.
 *
 * @experimental
 */
export function getRequestTypePropertyKeys(
  client: Client,
  parameters: GetRequestTypePropertyKeys,
  options?: RequestOptions,
): PageRequest<PropertyKeys, 'keys'> {
  return requestPages({
    method: 'getRequestTypePropertyKeys',
    initial: parameters,
    key: 'keys',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PropertyKeys> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/${parameters.requestTypeId}/property`,
        method: 'GET',
        headers: {
          'X-ExperimentalApi': 'opt-in',
        },
        schema: PropertyKeysSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the value of the property from a request type.
 *
 * Properties for a Request Type in next-gen are stored as Issue Type properties and therefore also available by calling
 * the Jira Cloud Platform [Get issue type
 * property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-get)
 * endpoint.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: User must
 * have permission to view the request type.
 *
 * @experimental
 */
export async function getRequestTypeProperty(
  client: Client,
  parameters: GetRequestTypeProperty,
  options?: RequestOptions,
): Promise<EntityProperty> {
  const config: SendRequestOptions<EntityProperty> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/${parameters.requestTypeId}/property/${parameters.propertyKey}`,
    method: 'GET',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    schema: EntityPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the value of a request type property. Use this resource to store custom data against a request type.
 *
 * Properties for a Request Type in next-gen are stored as Issue Type properties and therefore can also be set by
 * calling the Jira Cloud Platform [Set issue type
 * property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-put)
 * endpoint.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Jira
 * project administrator with a Jira Service Management agent license.
 *
 * @experimental
 */
export async function setRequestTypeProperty(
  client: Client,
  parameters: SetRequestTypeProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/${parameters.requestTypeId}/property/${parameters.propertyKey}`,
    method: 'PUT',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes a property from a request type.
 *
 * Properties for a Request Type in next-gen are stored as Issue Type properties and therefore can also be deleted by
 * calling the Jira Cloud Platform [Delete issue type
 * property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-delete)
 * endpoint.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**: Jira
 * project administrator with a Jira Service Management agent license.
 *
 * @experimental
 */
export async function deleteRequestTypeProperty(
  client: Client,
  parameters: DeleteRequestTypeProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttype/${parameters.requestTypeId}/property/${parameters.propertyKey}`,
    method: 'DELETE',
    headers: {
      'X-ExperimentalApi': 'opt-in',
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method returns a service desk's customer request type groups. Jira Service Management administrators can arrange
 * the customer request type groups in an arbitrary order for display on the customer portal; the groups are returned in
 * this order.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#permissions) required**:
 * Permission to view the service desk.
 */
export function getRequestTypeGroups(
  client: Client,
  parameters: GetRequestTypeGroups,
  options?: RequestOptions,
): PageRequest<Page<RequestTypeGroup>, 'values'> {
  return requestPages({
    method: 'getRequestTypeGroups',
    initial: parameters,
    key: 'values',
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<RequestTypeGroup>> = {
        url: `/rest/servicedeskapi/servicedesk/${parameters.serviceDeskId}/requesttypegroup`,
        method: 'GET',
        searchParams: {
          start: parameters.start,
          limit: parameters.limit,
        },
        schema: PagedRequestTypeGroupSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

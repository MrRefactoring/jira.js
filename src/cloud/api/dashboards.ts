import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageOfDashboardsSchema, type PageOfDashboards } from '../models/pageOfDashboards';
import { DashboardSchema, type Dashboard } from '../models/dashboard';
import {
  BulkEditShareableEntityResponseSchema,
  type BulkEditShareableEntityResponse,
} from '../models/bulkEditShareableEntityResponse';
import {
  AvailableDashboardGadgetsResponseSchema,
  type AvailableDashboardGadgetsResponse,
} from '../models/availableDashboardGadgetsResponse';
import { PageDashboardSchema } from '../models/pageDashboard';
import type { Page } from '../models/page';
import { DashboardGadgetResponseSchema, type DashboardGadgetResponse } from '../models/dashboardGadgetResponse';
import { DashboardGadgetSchema, type DashboardGadget } from '../models/dashboardGadget';
import { PropertyKeysSchema, type PropertyKeys } from '../models/propertyKeys';
import { EntityPropertySchema, type EntityProperty } from '../models/entityProperty';
import type { GetAllDashboards } from '../parameters/getAllDashboards';
import type { CreateDashboard } from '../parameters/createDashboard';
import type { BulkEditDashboards } from '../parameters/bulkEditDashboards';
import type { GetDashboardsPaginated } from '../parameters/getDashboardsPaginated';
import type { GetDashboardGadgets } from '../parameters/getDashboardGadgets';
import type { AddGadget } from '../parameters/addGadget';
import type { UpdateGadget } from '../parameters/updateGadget';
import type { RemoveGadget } from '../parameters/removeGadget';
import type { GetDashboardItemPropertyKeys } from '../parameters/getDashboardItemPropertyKeys';
import type { GetDashboardItemProperty } from '../parameters/getDashboardItemProperty';
import type { SetDashboardItemProperty } from '../parameters/setDashboardItemProperty';
import type { DeleteDashboardItemProperty } from '../parameters/deleteDashboardItemProperty';
import type { GetDashboard } from '../parameters/getDashboard';
import type { UpdateDashboard } from '../parameters/updateDashboard';
import type { DeleteDashboard } from '../parameters/deleteDashboard';
import type { CopyDashboard } from '../parameters/copyDashboard';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a list of dashboards owned by or shared with the user. The list may be filtered to include only favorite or
 * owned dashboards.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export function getAllDashboards(
  client: Client,
  parameters?: GetAllDashboards,
  options?: RequestOptions,
): PageRequest<PageOfDashboards, 'dashboards'> {
  return requestPages({
    method: 'getAllDashboards',
    initial: parameters,
    key: 'dashboards',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageOfDashboards> = {
        url: '/rest/api/3/dashboard',
        method: 'GET',
        searchParams: {
          filter: parameters?.filter,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
        },
        schema: PageOfDashboardsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a dashboard.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export async function createDashboard(
  client: Client,
  parameters: CreateDashboard,
  options?: RequestOptions,
): Promise<Dashboard> {
  const config: SendRequestOptions<Dashboard> = {
    url: '/rest/api/3/dashboard',
    method: 'POST',
    searchParams: {
      extendAdminPermissions: parameters.extendAdminPermissions,
    },
    body: {
      description: parameters.description,
      editPermissions: parameters.editPermissions,
      name: parameters.name,
      sharePermissions: parameters.sharePermissions,
    },
    schema: DashboardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Bulk edit dashboards. Maximum number of dashboards to be edited at the same time is 100.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None
 *
 * The dashboards to be updated must be owned by the user, or the user must be an administrator.
 *
 * @experimental
 */
export async function bulkEditDashboards(
  client: Client,
  parameters: BulkEditDashboards,
  options?: RequestOptions,
): Promise<BulkEditShareableEntityResponse> {
  const config: SendRequestOptions<BulkEditShareableEntityResponse> = {
    url: '/rest/api/3/dashboard/bulk/edit',
    method: 'PUT',
    body: {
      action: parameters.action,
      changeOwnerDetails: parameters.changeOwnerDetails,
      entityIds: parameters.entityIds,
      extendAdminPermissions: parameters.extendAdminPermissions,
      permissionDetails: parameters.permissionDetails,
    },
    schema: BulkEditShareableEntityResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Gets a list of all available gadgets that can be added to all dashboards.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export function getAvailableDashboardGadgets(
  client: Client,
  options?: RequestOptions,
): PageRequest<AvailableDashboardGadgetsResponse, 'gadgets'> {
  return requestPages({
    method: 'getAvailableDashboardGadgets',
    initial: undefined,
    key: 'gadgets',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<AvailableDashboardGadgetsResponse> = {
        url: '/rest/api/3/dashboard/gadgets',
        method: 'GET',
        schema: AvailableDashboardGadgetsResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of
 * dashboards. This operation is similar to [Get
 * dashboards](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-dashboard/#api-rest-api-3-dashboard-get)
 * except that the results can be refined to include dashboards that have specific attributes. For example, dashboards
 * with a particular name. When multiple attributes are specified only filters matching all attributes are returned.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** The
 * following dashboards that match the query parameters are returned:
 *
 * - Dashboards owned by the user. Not returned for anonymous users.
 * - Dashboards shared with a group that the user is a member of. Not returned for anonymous users.
 * - Dashboards shared with a private project that the user can browse. Not returned for anonymous users.
 * - Dashboards shared with a public project.
 * - Dashboards shared with the public.
 */
export function getDashboardsPaginated(
  client: Client,
  parameters?: GetDashboardsPaginated,
  options?: RequestOptions,
): PageRequest<Page<Dashboard>, 'values'> {
  return requestPages({
    method: 'getDashboardsPaginated',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Dashboard>> = {
        url: '/rest/api/3/dashboard/search',
        method: 'GET',
        searchParams: {
          dashboardName: parameters?.dashboardName,
          accountId: parameters?.accountId,
          groupname: parameters?.groupname,
          groupId: parameters?.groupId,
          projectId: parameters?.projectId,
          orderBy: parameters?.orderBy,
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          status: parameters?.status,
          expand: parameters?.expand,
        },
        schema: PageDashboardSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a list of dashboard gadgets on a dashboard.
 *
 * This operation returns:
 *
 * - Gadgets from a list of IDs, when `id` is set.
 * - Gadgets with a module key, when `moduleKey` is set.
 * - Gadgets from a list of URIs, when `uri` is set.
 * - All gadgets, when no other parameters are set.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export function getDashboardGadgets(
  client: Client,
  parameters: GetDashboardGadgets,
  options?: RequestOptions,
): PageRequest<DashboardGadgetResponse, 'gadgets'> {
  return requestPages({
    method: 'getDashboardGadgets',
    initial: parameters,
    key: 'gadgets',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DashboardGadgetResponse> = {
        url: `/rest/api/3/dashboard/${parameters.dashboardId}/gadget`,
        method: 'GET',
        searchParams: {
          moduleKey: parameters.moduleKey,
          uri: parameters.uri,
          gadgetId: parameters.gadgetId,
        },
        schema: DashboardGadgetResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Adds a gadget to a dashboard.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export async function addGadget(
  client: Client,
  parameters: AddGadget,
  options?: RequestOptions,
): Promise<DashboardGadget> {
  const config: SendRequestOptions<DashboardGadget> = {
    url: `/rest/api/3/dashboard/${parameters.dashboardId}/gadget`,
    method: 'POST',
    body: {
      color: parameters.color,
      ignoreUriAndModuleKeyValidation: parameters.ignoreUriAndModuleKeyValidation,
      moduleKey: parameters.moduleKey,
      position: parameters.position,
      title: parameters.title,
      uri: parameters.uri,
    },
    schema: DashboardGadgetSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Changes the title, position, and color of the gadget on a dashboard.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export async function updateGadget(client: Client, parameters: UpdateGadget, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/dashboard/${parameters.dashboardId}/gadget/${parameters.gadgetId}`,
    method: 'PUT',
    body: {
      color: parameters.color,
      position: parameters.position,
      title: parameters.title,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes a dashboard gadget from a dashboard.
 *
 * When a gadget is removed from a dashboard, other gadgets in the same column are moved up to fill the emptied
 * position.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * @experimental
 */
export async function removeGadget(client: Client, parameters: RemoveGadget, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/dashboard/${parameters.dashboardId}/gadget/${parameters.gadgetId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the keys of all properties for a dashboard item.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** The user
 * must have read permission of the dashboard or have the dashboard shared with them.
 */
export function getDashboardItemPropertyKeys(
  client: Client,
  parameters: GetDashboardItemPropertyKeys,
  options?: RequestOptions,
): PageRequest<PropertyKeys, 'keys'> {
  return requestPages({
    method: 'getDashboardItemPropertyKeys',
    initial: parameters,
    key: 'keys',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PropertyKeys> = {
        url: `/rest/api/3/dashboard/${parameters.dashboardId}/items/${parameters.itemId}/properties`,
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
 * Returns the key and value of a dashboard item property.
 *
 * A dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to
 * users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and
 * customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).
 *
 * When an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires
 * whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this
 * resource to store the item's content or configuration details. For more information on working with dashboard items,
 * see [ Building a dashboard item for a JIRA Connect
 * add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/)
 * and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.
 *
 * There is no resource to set or get dashboard items.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** The user
 * must have read permission of the dashboard or have the dashboard shared with them.
 */
export async function getDashboardItemProperty(
  client: Client,
  parameters: GetDashboardItemProperty,
  options?: RequestOptions,
): Promise<EntityProperty> {
  const config: SendRequestOptions<EntityProperty> = {
    url: `/rest/api/3/dashboard/${parameters.dashboardId}/items/${parameters.itemId}/properties/${parameters.propertyKey}`,
    method: 'GET',
    schema: EntityPropertySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Sets the value of a dashboard item property. Use this resource in apps to store custom data against a dashboard item.
 *
 * A dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to
 * users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and
 * customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).
 *
 * When an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires
 * whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this
 * resource to store the item's content or configuration details. For more information on working with dashboard items,
 * see [ Building a dashboard item for a JIRA Connect
 * add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/)
 * and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.
 *
 * There is no resource to set or get dashboard items.
 *
 * The value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum
 * length is 32768 characters.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** The user
 * must have edit permisson of the dashboard.
 */
export async function setDashboardItemProperty(
  client: Client,
  parameters: SetDashboardItemProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/dashboard/${parameters.dashboardId}/items/${parameters.itemId}/properties/${parameters.propertyKey}`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a dashboard item property.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** The user
 * must have edit permission of the dashboard.
 */
export async function deleteDashboardItemProperty(
  client: Client,
  parameters: DeleteDashboardItemProperty,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/dashboard/${parameters.dashboardId}/items/${parameters.itemId}/properties/${parameters.propertyKey}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a dashboard.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 *
 * However, to get a dashboard, the dashboard must be shared with the user or the user must own it. Note, users with the
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System
 * dashboard. The System dashboard is considered to be shared with all other users.
 */
export async function getDashboard(
  client: Client,
  parameters: GetDashboard,
  options?: RequestOptions,
): Promise<Dashboard> {
  const config: SendRequestOptions<Dashboard> = {
    url: `/rest/api/3/dashboard/${parameters.id}`,
    method: 'GET',
    schema: DashboardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates a dashboard, replacing all the dashboard details with those provided.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None
 *
 * The dashboard to be updated must be owned by the user.
 *
 * @experimental
 */
export async function updateDashboard(
  client: Client,
  parameters: UpdateDashboard,
  options?: RequestOptions,
): Promise<Dashboard> {
  const config: SendRequestOptions<Dashboard> = {
    url: `/rest/api/3/dashboard/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      extendAdminPermissions: parameters.extendAdminPermissions,
    },
    body: {
      description: parameters.description,
      editPermissions: parameters.editPermissions,
      name: parameters.name,
      sharePermissions: parameters.sharePermissions,
    },
    schema: DashboardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a dashboard.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None
 *
 * The dashboard to be deleted must be owned by the user.
 *
 * @experimental
 */
export async function deleteDashboard(
  client: Client,
  parameters: DeleteDashboard,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/dashboard/${parameters.id}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Copies a dashboard. Any values provided in the `dashboard` parameter replace those in the copied dashboard.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None
 *
 * The dashboard to be copied must be owned by or shared with the user.
 *
 * @experimental
 */
export async function copyDashboard(
  client: Client,
  parameters: CopyDashboard,
  options?: RequestOptions,
): Promise<Dashboard> {
  const config: SendRequestOptions<Dashboard> = {
    url: `/rest/api/3/dashboard/${parameters.id}/copy`,
    method: 'POST',
    searchParams: {
      extendAdminPermissions: parameters.extendAdminPermissions,
    },
    body: {
      description: parameters.description,
      editPermissions: parameters.editPermissions,
      name: parameters.name,
      sharePermissions: parameters.sharePermissions,
    },
    schema: DashboardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

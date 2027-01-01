import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PermissionSchemesSchema, type PermissionSchemes } from '../models/permissionSchemes';
import { PermissionSchemeSchema, type PermissionScheme } from '../models/permissionScheme';
import { PermissionGrantsSchema, type PermissionGrants } from '../models/permissionGrants';
import { PermissionGrantSchema, type PermissionGrant } from '../models/permissionGrant';
import type { GetAllPermissionSchemes } from '../parameters/getAllPermissionSchemes';
import type { CreatePermissionScheme } from '../parameters/createPermissionScheme';
import type { GetPermissionScheme } from '../parameters/getPermissionScheme';
import type { UpdatePermissionScheme } from '../parameters/updatePermissionScheme';
import type { DeletePermissionScheme } from '../parameters/deletePermissionScheme';
import type { GetPermissionSchemeGrants } from '../parameters/getPermissionSchemeGrants';
import type { CreatePermissionGrant } from '../parameters/createPermissionGrant';
import type { GetPermissionSchemeGrant } from '../parameters/getPermissionSchemeGrant';
import type { DeletePermissionSchemeEntity } from '../parameters/deletePermissionSchemeEntity';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns all permission schemes.
 *
 * ### About permission schemes and grants
 *
 * A permission scheme is a collection of permission grants. A permission grant consists of a `holder` and a
 * `permission`.
 *
 * #### Holder object
 *
 * The `holder` object contains information about the user or group being granted the permission. For example, the
 * _Administer projects_ permission is granted to a group named _Teams in space administrators_. In this case, the type
 * is `"type": "group"`, and the parameter is the group name, `"parameter": "Teams in space administrators"` and the
 * value is group ID, `"value": "ca85fac0-d974-40ca-a615-7af99c48d24f"`.
 *
 * The `holder` object is defined by the following properties:
 *
 * - `type` Identifies the user or group (see the list of types below).
 * - `parameter` As a group's name can change, use of `value` is recommended. The value of this property depends on the
 *   `type`. For example, if the `type` is a group, then you need to specify the group name.
 * - `value` The value of this property depends on the `type`. If the `type` is a group, then you need to specify the
 *   group ID. For other `type` it has the same value as `parameter`
 *
 * The following `types` are available. The expected values for `parameter` and `value` are given in parentheses (some
 * types may not have a `parameter` or `value`):
 *
 * - `anyone` Grant for anonymous users.
 * - `applicationRole` Grant for users with access to the specified application (application name, application name). See
 *   [Update product access settings](https://confluence.atlassian.com/x/3YxjL) for more information.
 * - `assignee` Grant for the user currently assigned to an issue.
 * - `group` Grant for the specified group (`parameter` : group name, `value` : group ID).
 * - `groupCustomField` Grant for a user in the group selected in the specified custom field (`parameter` : custom field
 *   ID, `value` : custom field ID).
 * - `projectLead` Grant for a project lead.
 * - `projectRole` Grant for the specified project role (`parameter` :project role ID, `value` : project role ID).
 * - `reporter` Grant for the user who reported the issue.
 * - `sd.customer.portal.only` Jira Service Desk only. Grants customers permission to access the customer portal but not
 *   Jira. See [Customizing Jira Service Desk permissions](https://confluence.atlassian.com/x/24dKLg) for more
 *   information.
 * - `user` Grant for the specified user (`parameter` : user ID - historically this was the userkey but that is deprecated
 *   and the account ID should be used, `value` : user ID).
 * - `userCustomField` Grant for a user selected in the specified custom field (`parameter` : custom field ID, `value` :
 *   custom field ID).
 *
 * #### Group custom field grants
 *
 * For new `groupCustomField` grants, use a Group Picker (single group) or Group Picker (multiple groups) custom field.
 * The following custom field types are deprecated for group grants:
 *
 * - Select List (single choice)
 * - Select List (multiple choices)
 * - Radio Buttons
 * - Checkboxes
 * - Date Time Picker
 * - Short text (plain text only), previously Text Field (single line)
 * - Category
 * - Epic Status
 *
 * Requests that create group custom field grants referencing these types return `400 Bad Request`. This restriction
 * also applies to `groupCF` members added to issue security levels. It does not deprecate these field types for other
 * uses or change user custom field grants.
 *
 * This validation does not remove existing grants or prevent their retrieval or deletion.
 *
 * #### Built-in permissions
 *
 * The [built-in Jira permissions](https://confluence.atlassian.com/x/yodKLg) are listed below. Apps can also define
 * custom permissions. See the [project
 * permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global
 * permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for
 * more information.
 *
 * **Administration permissions**
 *
 * - `ADMINISTER_PROJECTS`
 * - `EDIT_WORKFLOW`
 * - `EDIT_ISSUE_LAYOUT`
 *
 * **Project permissions**
 *
 * - `BROWSE_PROJECTS`
 * - `MANAGE_SPRINTS_PERMISSION` (Jira Software only)
 * - `SERVICEDESK_AGENT` (Jira Service Desk only)
 * - `VIEW_DEV_TOOLS` (Jira Software only)
 * - `VIEW_READONLY_WORKFLOW`
 *
 * **Issue permissions**
 *
 * - `ASSIGNABLE_USER`
 * - `ASSIGN_ISSUES`
 * - `CLOSE_ISSUES`
 * - `CREATE_ISSUES`
 * - `DELETE_ISSUES`
 * - `EDIT_ISSUES`
 * - `LINK_ISSUES`
 * - `MODIFY_REPORTER`
 * - `MOVE_ISSUES`
 * - `RESOLVE_ISSUES`
 * - `SCHEDULE_ISSUES`
 * - `SET_ISSUE_SECURITY`
 * - `TRANSITION_ISSUES`
 *
 * **Voters and watchers permissions**
 *
 * - `MANAGE_WATCHERS`
 * - `VIEW_VOTERS_AND_WATCHERS`
 *
 * **Comments permissions**
 *
 * - `ADD_COMMENTS`
 * - `DELETE_ALL_COMMENTS`
 * - `DELETE_OWN_COMMENTS`
 * - `EDIT_ALL_COMMENTS`
 * - `EDIT_OWN_COMMENTS`
 *
 * **Attachments permissions**
 *
 * - `CREATE_ATTACHMENTS`
 * - `DELETE_ALL_ATTACHMENTS`
 * - `DELETE_OWN_ATTACHMENTS`
 *
 * **Time tracking permissions**
 *
 * - `DELETE_ALL_WORKLOGS`
 * - `DELETE_OWN_WORKLOGS`
 * - `EDIT_ALL_WORKLOGS`
 * - `EDIT_OWN_WORKLOGS`
 * - `WORK_ON_ISSUES`
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export function getAllPermissionSchemes(
  client: Client,
  parameters?: GetAllPermissionSchemes,
  options?: RequestOptions,
): PageRequest<PermissionSchemes, 'permissionSchemes'> {
  return requestPages({
    method: 'getAllPermissionSchemes',
    initial: parameters,
    key: 'permissionSchemes',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PermissionSchemes> = {
        url: '/rest/api/3/permissionscheme',
        method: 'GET',
        searchParams: {
          expand: parameters?.expand,
        },
        schema: PermissionSchemesSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a new permission scheme. You can create a permission scheme with or without defining a set of permission
 * grants.
 *
 * For group custom field grants, use Group Picker (single group) or Group Picker (multiple groups) custom fields.
 * Requests referencing custom field types deprecated for group grants return `400 Bad Request`. See [Group custom field
 * grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#group-custom-field-grants) for the
 * deprecated field types.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createPermissionScheme(
  client: Client,
  parameters: CreatePermissionScheme,
  options?: RequestOptions,
): Promise<PermissionScheme> {
  const config: SendRequestOptions<PermissionScheme> = {
    url: '/rest/api/3/permissionscheme',
    method: 'POST',
    searchParams: {
      expand: parameters.expand,
    },
    body: parameters.body,
    schema: PermissionSchemeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a permission scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export async function getPermissionScheme(
  client: Client,
  parameters: GetPermissionScheme,
  options?: RequestOptions,
): Promise<PermissionScheme> {
  const config: SendRequestOptions<PermissionScheme> = {
    url: `/rest/api/3/permissionscheme/${parameters.schemeId}`,
    method: 'GET',
    searchParams: {
      expand: parameters.expand,
    },
    schema: PermissionSchemeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates a permission scheme. Below are some important things to note when using this resource:
 *
 * - If a permissions list is present in the request, then it is set in the permission scheme, overwriting _all existing_
 *   grants.
 * - If you want to update only the name and description, then do not send a permissions list in the request.
 * - Sending an empty list will remove all permission grants from the permission scheme.
 * - New group custom field grants referencing deprecated field types return `400 Bad Request`. Use Group Picker (single
 *   group) or Group Picker (multiple groups) custom fields. See [Group custom field
 *   grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#group-custom-field-grants) for the
 *   deprecated field types. Existing grants that are unchanged in the request are not rejected by this validation.
 *
 * If you want to add or delete a permission grant instead of updating the whole list, see [Create permission
 * grant](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#api-rest-api-3-permissionscheme-schemeId-permission-post)
 * or [Delete permission scheme
 * entity](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#api-rest-api-3-permissionscheme-schemeId-permission-permissionId-delete).
 *
 * See [About permission schemes and
 * grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#about-permission-schemes-and-grants)
 * for more details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function updatePermissionScheme(
  client: Client,
  parameters: UpdatePermissionScheme,
  options?: RequestOptions,
): Promise<PermissionScheme> {
  const config: SendRequestOptions<PermissionScheme> = {
    url: `/rest/api/3/permissionscheme/${parameters.schemeId}`,
    method: 'PUT',
    searchParams: {
      expand: parameters.expand,
    },
    body: parameters.body,
    schema: PermissionSchemeSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a permission scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deletePermissionScheme(
  client: Client,
  parameters: DeletePermissionScheme,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/permissionscheme/${parameters.schemeId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns all permission grants for a permission scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export function getPermissionSchemeGrants(
  client: Client,
  parameters: GetPermissionSchemeGrants,
  options?: RequestOptions,
): PageRequest<PermissionGrants, 'permissions'> {
  return requestPages({
    method: 'getPermissionSchemeGrants',
    initial: parameters,
    key: 'permissions',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PermissionGrants> = {
        url: `/rest/api/3/permissionscheme/${parameters.schemeId}/permission`,
        method: 'GET',
        searchParams: {
          expand: parameters.expand,
        },
        schema: PermissionGrantsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a permission grant in a permission scheme.
 *
 * For a group custom field grant, use a Group Picker (single group) or Group Picker (multiple groups) custom field.
 * Requests referencing a custom field type deprecated for group grants return `400 Bad Request`. See [Group custom
 * field grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#group-custom-field-grants) for the
 * deprecated field types.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function createPermissionGrant(
  client: Client,
  parameters: CreatePermissionGrant,
  options?: RequestOptions,
): Promise<PermissionGrant> {
  const config: SendRequestOptions<PermissionGrant> = {
    url: `/rest/api/3/permissionscheme/${parameters.schemeId}/permission`,
    method: 'POST',
    searchParams: {
      expand: parameters.expand,
    },
    body: {
      holder: parameters.holder,
      id: parameters.id,
      permission: parameters.permission,
      self: parameters.self,
    },
    schema: PermissionGrantSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a permission grant.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Permission
 * to access Jira.
 */
export async function getPermissionSchemeGrant(
  client: Client,
  parameters: GetPermissionSchemeGrant,
  options?: RequestOptions,
): Promise<PermissionGrant> {
  const config: SendRequestOptions<PermissionGrant> = {
    url: `/rest/api/3/permissionscheme/${parameters.schemeId}/permission/${parameters.permissionId}`,
    method: 'GET',
    searchParams: {
      expand: parameters.expand,
    },
    schema: PermissionGrantSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a permission grant from a permission scheme. See [About permission schemes and
 * grants](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#about-permission-schemes-and-grants)
 * for more details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deletePermissionSchemeEntity(
  client: Client,
  parameters: DeletePermissionSchemeEntity,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/permissionscheme/${parameters.schemeId}/permission/${parameters.permissionId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

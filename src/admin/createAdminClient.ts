import type { PageRequest } from '#/core/pageRequest';
import { type ClientConfig, type RequestOptions, ATLASSIAN_GATEWAY, createClient } from '#/core';
import type { AuthBearer } from '#/core';
import * as orgs from './api/orgs';
import * as units from './api/units';
import * as users from './api/users';
import * as groups from './api/groups';
import * as directory from './api/directory';
import * as domains from './api/domains';
import * as events from './api/events';
import * as policies from './api/policies';
import * as workspaces from './api/workspaces';
import * as meters from './api/meters';
import type {
  GetOrgs,
  GetOrgById,
  GetUnits,
  CreateUnit,
  GetUnitJobStatus,
  GetUnit,
  UpdateUnit,
  SearchDirectoryUsers,
  GetUsers,
  InviteUsers,
  GetUserRoleAssignments,
  GrantUserAccess,
  RevokeUserAccess,
  SuspendDirectoryUser,
  RestoreDirectoryUser,
  GetDirectoryUserDetails,
  RemoveDirectoryUser,
  AssignOrganizationRole,
  RevokeOrganizationRole,
  GetDirectoryUsersCount,
  GetUserStats,
  GetUserLastActiveDates,
  GetDirectoryUsers,
  SearchDirectoryGroups,
  GetGroupRoleAssignments,
  GrantGroupAccess,
  RevokeGroupAccess,
  AddUserToGroup,
  RemoveUserFromGroup,
  GetGroup,
  UpdateGroup,
  DeleteGroup,
  GetGroupsCount,
  GetGroupsStats,
  GetGroups,
  CreateGroup,
  GetDirectoriesForOrg,
  GetDomains,
  GetDomainById,
  GetEvents,
  PollEvents,
  GetEventById,
  GetEventActions,
  GetPolicies,
  CreatePolicy,
  GetPolicyById,
  UpdatePolicy,
  DeletePolicy,
  AddResourceToPolicy,
  UpdatePolicyResource,
  DeletePolicyResource,
  ValidatePolicy,
  QueryWorkspaces,
  ListMeters,
  GetMeter,
  GetMeterSummary,
  SearchAccountMeterUsage,
  SearchAccountMeterLimits,
  ListAccountMeterLimits,
  SetAccountMeterLimits,
  DeleteAccountMeterLimits,
  GetAccountMeterLimit,
  SetAccountMeterLimit,
  DeleteAccountMeterLimit,
  ListAccountMeterUsage,
  GetAccountMeterUsage,
} from './parameters';
import type {
  OrgPage,
  Org,
  UnitPage,
  CreateUnitResponse,
  JobStatus,
  UnitResponse,
  MultiDirectoryUserSearchPage,
  UserPage,
  MultidirectoryInviteSuccessResponse,
  MultiDirectoryUserRoleAssignmentPage,
  MultiDirectoryUserDetails,
  GetDirectoryUsersCount as GetDirectoryUsersCountModel,
  MultiDirectoryUserStats,
  UserProductAccessActivityPage,
  MultiDirectoryUserPage,
  MultiDirectoryGroupSearchPage,
  MultiDirectoryGroupRoleAssignmentPage,
  MultiDirectoryGroupDetails,
  GetGroupsCount as GetGroupsCountModel,
  MultiDirectoryGroupStats,
  MultiDirectoryGroupPage,
  MultiDirectoryUserDirectoryPage,
  DomainPage,
  Domain,
  EventPage,
  PollingEventPage,
  Event,
  EventActions,
  PolicyPage,
  Policy,
  PageDataResponseV2,
  MeterListResponse,
  UbpMeterResponse,
  UbpMeterSummaryResponse,
  AccountMeterUsageSearchResults,
  AccountMeterLimitSearchResults,
  UbpLimitPage,
  UbpSetLimitsResponse,
  UbpDeleteLimitsResponse,
  UbpLimitResponse,
  UbpUsagePage,
  UbpUsageResponse,
} from './models';

export type AdminClientConfig = Omit<ClientConfig, 'auth' | 'host'> & {
  /**
   * An organization API key, created under Settings in the organization's own administration.
   *
   * Nothing else reaches this API. A site API token answers 401 — measured — and so does OAuth 2.0 (3LO), whose scopes
   * are granted by a user for a site rather than by an organization for itself.
   */
  auth: AuthBearer;

  /**
   * The Atlassian gateway, which is where this API answers rather than on any site's host.
   *
   * Defaults to `https://api.atlassian.com`. There is nowhere else to point it; the field exists for a proxy.
   */
  host?: string;
};

export function createAdminClient(config: AdminClientConfig) {
  const client = createClient({
    ...config,
    host: config.host ?? ATLASSIAN_GATEWAY,
  });

  return {
    orgs: {
      getOrgs: (parameters?: GetOrgs, options?: RequestOptions): PageRequest<OrgPage, 'data'> =>
        orgs.getOrgs(client, parameters, options),
      getOrgById: (parameters: GetOrgById, options?: RequestOptions): Promise<Org> =>
        orgs.getOrgById(client, parameters, options),
    },
    units: {
      getUnits: (parameters: GetUnits, options?: RequestOptions): PageRequest<UnitPage, 'data.units'> =>
        units.getUnits(client, parameters, options),
      createUnit: (parameters: CreateUnit, options?: RequestOptions): Promise<CreateUnitResponse> =>
        units.createUnit(client, parameters, options),
      getUnitJobStatus: (parameters: GetUnitJobStatus, options?: RequestOptions): Promise<JobStatus> =>
        units.getUnitJobStatus(client, parameters, options),
      getUnit: (parameters: GetUnit, options?: RequestOptions): Promise<UnitResponse> =>
        units.getUnit(client, parameters, options),
      updateUnit: (parameters: UpdateUnit, options?: RequestOptions): Promise<UnitResponse> =>
        units.updateUnit(client, parameters, options),
    },
    users: {
      searchDirectoryUsers: (
        parameters: SearchDirectoryUsers,
        options?: RequestOptions,
      ): PageRequest<MultiDirectoryUserSearchPage, 'data'> => users.searchDirectoryUsers(client, parameters, options),
      getUsers: (parameters: GetUsers, options?: RequestOptions): PageRequest<UserPage, 'data'> =>
        users.getUsers(client, parameters, options),
      inviteUsers: (parameters: InviteUsers, options?: RequestOptions): Promise<MultidirectoryInviteSuccessResponse> =>
        users.inviteUsers(client, parameters, options),
      getUserRoleAssignments: (
        parameters: GetUserRoleAssignments,
        options?: RequestOptions,
      ): PageRequest<MultiDirectoryUserRoleAssignmentPage, 'data'> =>
        users.getUserRoleAssignments(client, parameters, options),
      grantUserAccess: (parameters: GrantUserAccess, options?: RequestOptions): Promise<void> =>
        users.grantUserAccess(client, parameters, options),
      revokeUserAccess: (parameters: RevokeUserAccess, options?: RequestOptions): Promise<void> =>
        users.revokeUserAccess(client, parameters, options),
      suspendDirectoryUser: (parameters: SuspendDirectoryUser, options?: RequestOptions): Promise<void> =>
        users.suspendDirectoryUser(client, parameters, options),
      restoreDirectoryUser: (parameters: RestoreDirectoryUser, options?: RequestOptions): Promise<void> =>
        users.restoreDirectoryUser(client, parameters, options),
      getDirectoryUserDetails: (
        parameters: GetDirectoryUserDetails,
        options?: RequestOptions,
      ): Promise<MultiDirectoryUserDetails> => users.getDirectoryUserDetails(client, parameters, options),
      removeDirectoryUser: (parameters: RemoveDirectoryUser, options?: RequestOptions): Promise<void> =>
        users.removeDirectoryUser(client, parameters, options),
      assignOrganizationRole: (parameters: AssignOrganizationRole, options?: RequestOptions): Promise<void> =>
        users.assignOrganizationRole(client, parameters, options),
      revokeOrganizationRole: (parameters: RevokeOrganizationRole, options?: RequestOptions): Promise<void> =>
        users.revokeOrganizationRole(client, parameters, options),
      getDirectoryUsersCount: (
        parameters: GetDirectoryUsersCount,
        options?: RequestOptions,
      ): Promise<GetDirectoryUsersCountModel> => users.getDirectoryUsersCount(client, parameters, options),
      getUserStats: (parameters: GetUserStats, options?: RequestOptions): Promise<MultiDirectoryUserStats> =>
        users.getUserStats(client, parameters, options),
      getUserLastActiveDates: (
        parameters: GetUserLastActiveDates,
        options?: RequestOptions,
      ): PageRequest<UserProductAccessActivityPage, 'data.product_access'> =>
        users.getUserLastActiveDates(client, parameters, options),
      /**
       * @deprecated **This API is deprecated and will no longer work after June 30, 2027.** Use the [Search for users
       *   in an organization
       *   endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-users/#api-v2-orgs-orgid-directories-directoryid-users-search-post)
       *   instead.
       */
      getDirectoryUsers: (
        parameters: GetDirectoryUsers,
        options?: RequestOptions,
      ): PageRequest<MultiDirectoryUserPage, 'data'> => users.getDirectoryUsers(client, parameters, options),
    },
    groups: {
      searchDirectoryGroups: (
        parameters: SearchDirectoryGroups,
        options?: RequestOptions,
      ): PageRequest<MultiDirectoryGroupSearchPage, 'data'> =>
        groups.searchDirectoryGroups(client, parameters, options),
      getGroupRoleAssignments: (
        parameters: GetGroupRoleAssignments,
        options?: RequestOptions,
      ): PageRequest<MultiDirectoryGroupRoleAssignmentPage, 'data'> =>
        groups.getGroupRoleAssignments(client, parameters, options),
      grantGroupAccess: (parameters: GrantGroupAccess, options?: RequestOptions): Promise<void> =>
        groups.grantGroupAccess(client, parameters, options),
      revokeGroupAccess: (parameters: RevokeGroupAccess, options?: RequestOptions): Promise<void> =>
        groups.revokeGroupAccess(client, parameters, options),
      addUserToGroup: (parameters: AddUserToGroup, options?: RequestOptions): Promise<void> =>
        groups.addUserToGroup(client, parameters, options),
      removeUserFromGroup: (parameters: RemoveUserFromGroup, options?: RequestOptions): Promise<void> =>
        groups.removeUserFromGroup(client, parameters, options),
      getGroup: (parameters: GetGroup, options?: RequestOptions): Promise<MultiDirectoryGroupDetails> =>
        groups.getGroup(client, parameters, options),
      updateGroup: (parameters: UpdateGroup, options?: RequestOptions): Promise<void> =>
        groups.updateGroup(client, parameters, options),
      deleteGroup: (parameters: DeleteGroup, options?: RequestOptions): Promise<void> =>
        groups.deleteGroup(client, parameters, options),
      getGroupsCount: (parameters: GetGroupsCount, options?: RequestOptions): Promise<GetGroupsCountModel> =>
        groups.getGroupsCount(client, parameters, options),
      getGroupsStats: (
        parameters: GetGroupsStats,
        options?: RequestOptions,
      ): PageRequest<MultiDirectoryGroupStats, 'types'> => groups.getGroupsStats(client, parameters, options),
      /**
       * @deprecated **This API is deprecated and will no longer work after June 30, 2027.** Use the [Search for groups
       *   in an organization
       *   endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-groups/#api-v2-orgs-orgid-directories-directoryid-groups-search-post)
       *   instead.
       */
      getGroups: (parameters: GetGroups, options?: RequestOptions): PageRequest<MultiDirectoryGroupPage, 'data'> =>
        groups.getGroups(client, parameters, options),
      createGroup: (parameters: CreateGroup, options?: RequestOptions): Promise<void> =>
        groups.createGroup(client, parameters, options),
    },
    directory: {
      getDirectoriesForOrg: (
        parameters: GetDirectoriesForOrg,
        options?: RequestOptions,
      ): PageRequest<MultiDirectoryUserDirectoryPage, 'data'> =>
        directory.getDirectoriesForOrg(client, parameters, options),
    },
    domains: {
      getDomains: (parameters: GetDomains, options?: RequestOptions): PageRequest<DomainPage, 'data'> =>
        domains.getDomains(client, parameters, options),
      getDomainById: (parameters: GetDomainById, options?: RequestOptions): Promise<Domain> =>
        domains.getDomainById(client, parameters, options),
    },
    events: {
      getEvents: (parameters: GetEvents, options?: RequestOptions): PageRequest<EventPage, 'data'> =>
        events.getEvents(client, parameters, options),
      pollEvents: (parameters: PollEvents, options?: RequestOptions): PageRequest<PollingEventPage, 'data'> =>
        events.pollEvents(client, parameters, options),
      /** @deprecated Requests start failing on December 21, 2026. Use `getEvents` or `pollEvents`. */
      getEventById: (parameters: GetEventById, options?: RequestOptions): Promise<Event> =>
        events.getEventById(client, parameters, options),
      getEventActions: (parameters: GetEventActions, options?: RequestOptions): PageRequest<EventActions, 'data'> =>
        events.getEventActions(client, parameters, options),
    },
    policies: {
      getPolicies: (parameters: GetPolicies, options?: RequestOptions): PageRequest<PolicyPage, 'data'> =>
        policies.getPolicies(client, parameters, options),
      createPolicy: (parameters: CreatePolicy, options?: RequestOptions): Promise<Policy> =>
        policies.createPolicy(client, parameters, options),
      getPolicyById: (parameters: GetPolicyById, options?: RequestOptions): Promise<Policy> =>
        policies.getPolicyById(client, parameters, options),
      updatePolicy: (parameters: UpdatePolicy, options?: RequestOptions): Promise<Policy> =>
        policies.updatePolicy(client, parameters, options),
      deletePolicy: (parameters: DeletePolicy, options?: RequestOptions): Promise<void> =>
        policies.deletePolicy(client, parameters, options),
      addResourceToPolicy: (parameters: AddResourceToPolicy, options?: RequestOptions): Promise<Policy> =>
        policies.addResourceToPolicy(client, parameters, options),
      updatePolicyResource: (parameters: UpdatePolicyResource, options?: RequestOptions): Promise<Policy> =>
        policies.updatePolicyResource(client, parameters, options),
      deletePolicyResource: (parameters: DeletePolicyResource, options?: RequestOptions): Promise<void> =>
        policies.deletePolicyResource(client, parameters, options),
      validatePolicy: (parameters: ValidatePolicy, options?: RequestOptions): Promise<void> =>
        policies.validatePolicy(client, parameters, options),
    },
    workspaces: {
      queryWorkspaces: (
        parameters: QueryWorkspaces,
        options?: RequestOptions,
      ): PageRequest<PageDataResponseV2, 'data'> => workspaces.queryWorkspaces(client, parameters, options),
    },
    meters: {
      listMeters: (parameters: ListMeters, options?: RequestOptions): PageRequest<MeterListResponse, 'data'> =>
        meters.listMeters(client, parameters, options),
      getMeter: (parameters: GetMeter, options?: RequestOptions): Promise<UbpMeterResponse> =>
        meters.getMeter(client, parameters, options),
      getMeterSummary: (parameters: GetMeterSummary, options?: RequestOptions): Promise<UbpMeterSummaryResponse> =>
        meters.getMeterSummary(client, parameters, options),
      searchAccountMeterUsage: (
        parameters: SearchAccountMeterUsage,
        options?: RequestOptions,
      ): PageRequest<AccountMeterUsageSearchResults, 'data'> =>
        meters.searchAccountMeterUsage(client, parameters, options),
      searchAccountMeterLimits: (
        parameters: SearchAccountMeterLimits,
        options?: RequestOptions,
      ): PageRequest<AccountMeterLimitSearchResults, 'data'> =>
        meters.searchAccountMeterLimits(client, parameters, options),
      listAccountMeterLimits: (
        parameters: ListAccountMeterLimits,
        options?: RequestOptions,
      ): PageRequest<UbpLimitPage, 'data'> => meters.listAccountMeterLimits(client, parameters, options),
      setAccountMeterLimits: (
        parameters: SetAccountMeterLimits,
        options?: RequestOptions,
      ): Promise<UbpSetLimitsResponse> => meters.setAccountMeterLimits(client, parameters, options),
      deleteAccountMeterLimits: (
        parameters: DeleteAccountMeterLimits,
        options?: RequestOptions,
      ): Promise<UbpDeleteLimitsResponse> => meters.deleteAccountMeterLimits(client, parameters, options),
      getAccountMeterLimit: (parameters: GetAccountMeterLimit, options?: RequestOptions): Promise<UbpLimitResponse> =>
        meters.getAccountMeterLimit(client, parameters, options),
      setAccountMeterLimit: (parameters: SetAccountMeterLimit, options?: RequestOptions): Promise<UbpLimitResponse> =>
        meters.setAccountMeterLimit(client, parameters, options),
      deleteAccountMeterLimit: (parameters: DeleteAccountMeterLimit, options?: RequestOptions): Promise<void> =>
        meters.deleteAccountMeterLimit(client, parameters, options),
      listAccountMeterUsage: (
        parameters: ListAccountMeterUsage,
        options?: RequestOptions,
      ): PageRequest<UbpUsagePage, 'data'> => meters.listAccountMeterUsage(client, parameters, options),
      getAccountMeterUsage: (parameters: GetAccountMeterUsage, options?: RequestOptions): Promise<UbpUsageResponse> =>
        meters.getAccountMeterUsage(client, parameters, options),
    },
  };
}

export type AdminClient = ReturnType<typeof createAdminClient>;

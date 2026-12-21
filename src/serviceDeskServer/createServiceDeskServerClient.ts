import { resource } from '#/core/resource';
import type { PageRequest } from '#/core/pageRequest';
import { type ClientConfig, type Client, type RequestOptions, createClient } from '#/core';
import type { AuthBasic, AuthBearer, AuthOAuth2Server } from '#/core';
import * as approvals from './api/approvals';
import * as requestAttachments from './api/requestAttachments';
import * as customerRequests from './api/customerRequests';
import * as customers from './api/customers';
import * as customerTransitions from './api/customerTransitions';
import * as organizations from './api/organizations';
import * as serviceDeskOrganizations from './api/serviceDeskOrganizations';
import * as portals from './api/portals';
import * as queues from './api/queues';
import * as requestTypes from './api/requestTypes';
import * as requestTypePermissions from './api/requestTypePermissions';
import * as serviceDesks from './api/serviceDesks';
import * as info from './api/info';
import * as queueSettings from './api/queueSettings';
import type {
  GetApprovalById,
  AnswerApproval,
  GetApprovalCommentConfig,
  GetApprovals,
  CreateAttachment,
  AttachTemporaryFile,
  GetRequestComments,
  CreateRequestComment,
  GetRequestCommentById,
  GetMyCustomerRequests,
  CreateCustomerRequest,
  GetCustomerRequestByIdOrKey,
  GetRequestParticipants,
  AddRequestParticipants,
  RemoveRequestParticipants,
  GetSlaInformation,
  GetSlaInformationById,
  GetCustomerRequestStatus,
  CreateCustomer,
  AddCustomers,
  GetCustomerTransitions,
  PerformCustomerTransition,
  GetUsersInOrganization,
  AddUsersToOrganization,
  RemoveUsersFromOrganization,
  PreviewCleanUpOrganizations,
  CleanUpOrganizations,
  GetOrganizations,
  CreateOrganization,
  GetOrganization,
  DeleteOrganization,
  GetServiceDeskOrganizations,
  AddOrganization,
  RemoveOrganization,
  GetPortal,
  GetPortalByProjectKey,
  GetPortals,
  GetQueues,
  CreateQueue,
  GetQueue,
  UpdateQueue,
  DeleteQueue,
  GetIssuesInQueue,
  ReorderQueues,
  GetRequestTypeFields,
  GetRequestTypeGroups,
  GetRequestTypes,
  CreateRequestType,
  UpdateRequestType,
  GetRequestTypeById,
  DeleteRequestType,
  GetPermissionsByRequestTypeId,
  UpsertRequestTypePermission,
  GetServiceDeskById,
  GetServiceDesks,
  GetQueueSettingsOnProject,
  SetShouldQueuesIncludeCountGlobally,
  SetShouldQueuesIncludeCountOnProject,
  SetShouldQueuesUseCountCacheGlobally,
  SetShouldQueuesUseCountCacheOnProject,
} from './parameters';
import type {
  Approval,
  ApprovalCommentConfig,
  Page,
  AttachmentCreateResult,
  CreateTemporaryWebAttachmentResult,
  Comment,
  CustomerRequest,
  User,
  SlaInformation,
  CustomerRequestStatus,
  CustomerTransition,
  CustomerOrganization,
  Organization,
  Portal,
  Queue,
  Issue,
  CustomerRequestCreateMeta,
  RequestTypeGroup,
  RequestType,
  RequestTypePermission,
  ServiceDesk,
  SoftwareInfo,
  QueueSettings,
} from './models';

export type ServiceDeskServerClientConfig = Omit<ClientConfig, 'auth' | 'host'> & {
  /** The instance to answer on, context path included. Data Center has no gateway and no cloud id. */
  host: string;

  /**
   * A local account, a personal access token, or OAuth 2.0 against the instance's own authorization server.
   *
   * Cloud's `oauth2` is absent by design: it resolves a cloud id and routes every request through `api.atlassian.com`,
   * so a client built with it never reaches the host given here.
   */
  auth?: AuthBasic | AuthBearer | AuthOAuth2Server;
};

export function createServiceDeskServerClient(clientConfig: ServiceDeskServerClientConfig | Client) {
  const client = createClient(clientConfig);

  const endpoints = {
    approvals: {
      getApprovalById: (parameters: GetApprovalById, options?: RequestOptions): Promise<Approval> =>
        approvals.getApprovalById(client, parameters, options),
      answerApproval: (parameters: AnswerApproval, options?: RequestOptions): Promise<Approval> =>
        approvals.answerApproval(client, parameters, options),
      getApprovalCommentConfig: (
        parameters: GetApprovalCommentConfig,
        options?: RequestOptions,
      ): Promise<ApprovalCommentConfig> => approvals.getApprovalCommentConfig(client, parameters, options),
      getApprovals: (parameters: GetApprovals, options?: RequestOptions): PageRequest<Page<Approval>, 'values'> =>
        approvals.getApprovals(client, parameters, options),
    },
    requestAttachments: {
      createAttachment: (parameters: CreateAttachment, options?: RequestOptions): Promise<AttachmentCreateResult> =>
        requestAttachments.createAttachment(client, parameters, options),
      attachTemporaryFile: (
        parameters: AttachTemporaryFile,
        options?: RequestOptions,
      ): Promise<CreateTemporaryWebAttachmentResult> =>
        requestAttachments.attachTemporaryFile(client, parameters, options),
    },
    customerRequests: {
      getRequestComments: (
        parameters: GetRequestComments,
        options?: RequestOptions,
      ): PageRequest<Page<Comment>, 'values'> => customerRequests.getRequestComments(client, parameters, options),
      createRequestComment: (parameters: CreateRequestComment, options?: RequestOptions): Promise<Comment> =>
        customerRequests.createRequestComment(client, parameters, options),
      getRequestCommentById: (parameters: GetRequestCommentById, options?: RequestOptions): Promise<Comment> =>
        customerRequests.getRequestCommentById(client, parameters, options),
      getMyCustomerRequests: (
        parameters?: GetMyCustomerRequests,
        options?: RequestOptions,
      ): PageRequest<Page<CustomerRequest>, 'values'> =>
        customerRequests.getMyCustomerRequests(client, parameters, options),
      createCustomerRequest: (parameters: CreateCustomerRequest, options?: RequestOptions): Promise<CustomerRequest> =>
        customerRequests.createCustomerRequest(client, parameters, options),
      getCustomerRequestByIdOrKey: (
        parameters: GetCustomerRequestByIdOrKey,
        options?: RequestOptions,
      ): Promise<CustomerRequest> => customerRequests.getCustomerRequestByIdOrKey(client, parameters, options),
      getRequestParticipants: (
        parameters: GetRequestParticipants,
        options?: RequestOptions,
      ): PageRequest<Page<User>, 'values'> => customerRequests.getRequestParticipants(client, parameters, options),
      addRequestParticipants: (parameters: AddRequestParticipants, options?: RequestOptions): Promise<Page<User>> =>
        customerRequests.addRequestParticipants(client, parameters, options),
      removeRequestParticipants: (
        parameters: RemoveRequestParticipants,
        options?: RequestOptions,
      ): Promise<Page<User>> => customerRequests.removeRequestParticipants(client, parameters, options),
      getSlaInformation: (
        parameters: GetSlaInformation,
        options?: RequestOptions,
      ): PageRequest<Page<SlaInformation>, 'values'> => customerRequests.getSlaInformation(client, parameters, options),
      getSlaInformationById: (parameters: GetSlaInformationById, options?: RequestOptions): Promise<SlaInformation> =>
        customerRequests.getSlaInformationById(client, parameters, options),
      getCustomerRequestStatus: (
        parameters: GetCustomerRequestStatus,
        options?: RequestOptions,
      ): PageRequest<Page<CustomerRequestStatus>, 'values'> =>
        customerRequests.getCustomerRequestStatus(client, parameters, options),
    },
    customers: {
      createCustomer: (parameters: CreateCustomer, options?: RequestOptions): Promise<User> =>
        customers.createCustomer(client, parameters, options),
      addCustomers: (parameters: AddCustomers, options?: RequestOptions): Promise<User> =>
        customers.addCustomers(client, parameters, options),
    },
    customerTransitions: {
      getCustomerTransitions: (
        parameters: GetCustomerTransitions,
        options?: RequestOptions,
      ): PageRequest<Page<CustomerTransition>, 'values'> =>
        customerTransitions.getCustomerTransitions(client, parameters, options),
      performCustomerTransition: (parameters: PerformCustomerTransition, options?: RequestOptions): Promise<void> =>
        customerTransitions.performCustomerTransition(client, parameters, options),
    },
    organizations: {
      getUsersInOrganization: (
        parameters: GetUsersInOrganization,
        options?: RequestOptions,
      ): PageRequest<Page<User>, 'values'> => organizations.getUsersInOrganization(client, parameters, options),
      addUsersToOrganization: (parameters: AddUsersToOrganization, options?: RequestOptions): Promise<void> =>
        organizations.addUsersToOrganization(client, parameters, options),
      removeUsersFromOrganization: (parameters: RemoveUsersFromOrganization, options?: RequestOptions): Promise<void> =>
        organizations.removeUsersFromOrganization(client, parameters, options),
      previewCleanUpOrganizations: (
        parameters?: PreviewCleanUpOrganizations,
        options?: RequestOptions,
      ): PageRequest<CustomerOrganization[]> => organizations.previewCleanUpOrganizations(client, parameters, options),
      cleanUpOrganizations: (parameters: CleanUpOrganizations, options?: RequestOptions): Promise<number> =>
        organizations.cleanUpOrganizations(client, parameters, options),
      getOrganizations: (
        parameters?: GetOrganizations,
        options?: RequestOptions,
      ): PageRequest<Page<Organization>, 'values'> => organizations.getOrganizations(client, parameters, options),
      createOrganization: (parameters: CreateOrganization, options?: RequestOptions): Promise<Organization> =>
        organizations.createOrganization(client, parameters, options),
      getOrganization: (parameters: GetOrganization, options?: RequestOptions): Promise<Organization> =>
        organizations.getOrganization(client, parameters, options),
      deleteOrganization: (parameters: DeleteOrganization, options?: RequestOptions): Promise<void> =>
        organizations.deleteOrganization(client, parameters, options),
    },
    serviceDeskOrganizations: {
      getServiceDeskOrganizations: (
        parameters: GetServiceDeskOrganizations,
        options?: RequestOptions,
      ): PageRequest<Page<Organization>, 'values'> =>
        serviceDeskOrganizations.getServiceDeskOrganizations(client, parameters, options),
      addOrganization: (parameters: AddOrganization, options?: RequestOptions): Promise<void> =>
        serviceDeskOrganizations.addOrganization(client, parameters, options),
      removeOrganization: (parameters: RemoveOrganization, options?: RequestOptions): Promise<void> =>
        serviceDeskOrganizations.removeOrganization(client, parameters, options),
    },
    portals: {
      getPortal: (parameters: GetPortal, options?: RequestOptions): Promise<Portal> =>
        portals.getPortal(client, parameters, options),
      getPortalByProjectKey: (parameters: GetPortalByProjectKey, options?: RequestOptions): Promise<Portal> =>
        portals.getPortalByProjectKey(client, parameters, options),
      getPortals: (parameters?: GetPortals, options?: RequestOptions): PageRequest<Page<Portal>, 'values'> =>
        portals.getPortals(client, parameters, options),
    },
    queues: {
      getQueues: (parameters: GetQueues, options?: RequestOptions): PageRequest<Page<Queue>, 'values'> =>
        queues.getQueues(client, parameters, options),
      createQueue: (parameters: CreateQueue, options?: RequestOptions): Promise<Queue> =>
        queues.createQueue(client, parameters, options),
      getQueue: (parameters: GetQueue, options?: RequestOptions): Promise<Queue> =>
        queues.getQueue(client, parameters, options),
      updateQueue: (parameters: UpdateQueue, options?: RequestOptions): Promise<Queue> =>
        queues.updateQueue(client, parameters, options),
      deleteQueue: (parameters: DeleteQueue, options?: RequestOptions): Promise<void> =>
        queues.deleteQueue(client, parameters, options),
      getIssuesInQueue: (parameters: GetIssuesInQueue, options?: RequestOptions): PageRequest<Page<Issue>, 'values'> =>
        queues.getIssuesInQueue(client, parameters, options),
      reorderQueues: (parameters: ReorderQueues, options?: RequestOptions): Promise<Queue[]> =>
        queues.reorderQueues(client, parameters, options),
    },
    requestTypes: {
      getRequestTypeFields: (
        parameters: GetRequestTypeFields,
        options?: RequestOptions,
      ): PageRequest<CustomerRequestCreateMeta, 'requestTypeFields'> =>
        requestTypes.getRequestTypeFields(client, parameters, options),
      getRequestTypeGroups: (
        parameters: GetRequestTypeGroups,
        options?: RequestOptions,
      ): PageRequest<Page<RequestTypeGroup>, 'values'> =>
        requestTypes.getRequestTypeGroups(client, parameters, options),
      getRequestTypes: (
        parameters: GetRequestTypes,
        options?: RequestOptions,
      ): PageRequest<Page<RequestType>, 'values'> => requestTypes.getRequestTypes(client, parameters, options),
      createRequestType: (parameters: CreateRequestType, options?: RequestOptions): Promise<RequestType> =>
        requestTypes.createRequestType(client, parameters, options),
      updateRequestType: (parameters: UpdateRequestType, options?: RequestOptions): Promise<RequestType> =>
        requestTypes.updateRequestType(client, parameters, options),
      getRequestTypeById: (parameters: GetRequestTypeById, options?: RequestOptions): Promise<RequestType> =>
        requestTypes.getRequestTypeById(client, parameters, options),
      deleteRequestType: (parameters: DeleteRequestType, options?: RequestOptions): Promise<void> =>
        requestTypes.deleteRequestType(client, parameters, options),
    },
    requestTypePermissions: {
      getPermissionsByRequestTypeId: (
        parameters: GetPermissionsByRequestTypeId,
        options?: RequestOptions,
      ): PageRequest<RequestTypePermission, 'permissions'> =>
        requestTypePermissions.getPermissionsByRequestTypeId(client, parameters, options),
      upsertRequestTypePermission: (
        parameters: UpsertRequestTypePermission,
        options?: RequestOptions,
      ): Promise<RequestTypePermission> =>
        requestTypePermissions.upsertRequestTypePermission(client, parameters, options),
    },
    serviceDesks: {
      getServiceDeskById: (parameters: GetServiceDeskById, options?: RequestOptions): Promise<ServiceDesk> =>
        serviceDesks.getServiceDeskById(client, parameters, options),
      getServiceDesks: (
        parameters?: GetServiceDesks,
        options?: RequestOptions,
      ): PageRequest<Page<ServiceDesk>, 'values'> => serviceDesks.getServiceDesks(client, parameters, options),
    },
    info: {
      getInfo: (options?: RequestOptions): Promise<SoftwareInfo> => info.getInfo(client, options),
    },
    queueSettings: {
      getQueueSettingsOnProject: (
        parameters: GetQueueSettingsOnProject,
        options?: RequestOptions,
      ): Promise<QueueSettings> => queueSettings.getQueueSettingsOnProject(client, parameters, options),
      setShouldQueuesIncludeCountGlobally: (
        parameters: SetShouldQueuesIncludeCountGlobally,
        options?: RequestOptions,
      ): Promise<void> => queueSettings.setShouldQueuesIncludeCountGlobally(client, parameters, options),
      setShouldQueuesIncludeCountOnProject: (
        parameters: SetShouldQueuesIncludeCountOnProject,
        options?: RequestOptions,
      ): Promise<void> => queueSettings.setShouldQueuesIncludeCountOnProject(client, parameters, options),
      setShouldQueuesUseCountCacheGlobally: (
        parameters: SetShouldQueuesUseCountCacheGlobally,
        options?: RequestOptions,
      ): Promise<void> => queueSettings.setShouldQueuesUseCountCacheGlobally(client, parameters, options),
      setShouldQueuesUseCountCacheOnProject: (
        parameters: SetShouldQueuesUseCountCacheOnProject,
        options?: RequestOptions,
      ): Promise<void> => queueSettings.setShouldQueuesUseCountCacheOnProject(client, parameters, options),
    },
  };

  return {
    ...endpoints,
    /** @experimental */
    request: Object.assign(
      (issueIdOrKey: string) => ({
        ...resource(o => endpoints.customerRequests.getCustomerRequestByIdOrKey({ issueIdOrKey }, o)),
        comments: () => endpoints.customerRequests.getRequestComments({ issueIdOrKey }),
        comment: (commentId: string) =>
          resource(o => endpoints.customerRequests.getRequestCommentById({ issueIdOrKey, commentId }, o)),
      }),
      endpoints.customerRequests,
    ),
    /** @experimental */
    serviceDesk: (serviceDeskId: string) => ({
      ...resource(o => endpoints.serviceDesks.getServiceDeskById({ serviceDeskId }, o)),
      requestTypes: () => endpoints.requestTypes.getRequestTypes({ serviceDeskId }),
    }),
  };
}

export type ServiceDeskServerClient = ReturnType<typeof createServiceDeskServerClient>;

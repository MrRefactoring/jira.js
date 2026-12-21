import { resource } from '#/core/resource';
import type { PageRequest } from '#/core/pageRequest';
import { type ClientConfig, type Client, type RequestOptions, createClient, type Buffer } from '#/core';
import * as assets from './api/assets';
import * as customer from './api/customer';
import * as info from './api/info';
import * as knowledgebase from './api/knowledgebase';
import * as organization from './api/organization';
import * as request from './api/request';
import * as requesttype from './api/requesttype';
import * as servicedesk from './api/servicedesk';
import type {
  GetAssetsWorkspaces,
  GetInsightWorkspaces,
  CreateCustomer,
  CreateCustomerSkippingPermissionCheck,
  RevokePortalOnlyAccessForUser,
  GetArticles,
  ViewArticle,
  GetOrganizations,
  CreateOrganization,
  GetOrganization,
  DeleteOrganization,
  GetPropertiesKeys,
  GetProperty,
  SetProperty,
  DeleteProperty,
  GetUsersInOrganization,
  AddUsersToOrganization,
  RemoveUsersFromOrganization,
  GetServiceDeskOrganizations,
  AddOrganization,
  RemoveOrganization,
  GetCustomerRequests,
  CreateCustomerRequest,
  ValidateCustomerRequest,
  GetCustomerRequestByIdOrKey,
  GetApprovals,
  GetApprovalById,
  AnswerApproval,
  GetAttachmentsForRequest,
  CreateCommentWithAttachment,
  GetAttachmentContent,
  GetAttachmentThumbnail,
  GetRequestComments,
  CreateRequestComment,
  GetRequestCommentById,
  GetCommentAttachments,
  GetSubscriptionStatus,
  Subscribe,
  Unsubscribe,
  GetRequestParticipants,
  AddRequestParticipants,
  RemoveRequestParticipants,
  GetSlaInformation,
  GetSlaInformationById,
  GetCustomerRequestStatus,
  GetCustomerTransitions,
  PerformCustomerTransition,
  GetFeedback,
  SubmitFeedback,
  DeleteFeedback,
  GetAllRequestTypes,
  GetServiceDesks,
  GetServiceDeskById,
  AttachTemporaryFile,
  GetCustomers,
  AddCustomers,
  RemoveCustomers,
  InviteCustomer,
  AddCustomersSkippingPermissionCheck,
  GetServiceDeskArticles,
  GetQueues,
  GetQueue,
  GetIssuesInQueue,
  GetRequestTypes,
  CreateRequestType,
  CheckRequestTypePermissions,
  GetRequestTypeById,
  DeleteRequestType,
  GetRequestTypeFields,
  GetRequestTypePropertyKeys,
  GetRequestTypeProperty,
  SetRequestTypeProperty,
  DeleteRequestTypeProperty,
  GetRequestTypeGroups,
} from './parameters';
import type {
  Page,
  AssetsWorkspace,
  InsightWorkspace,
  User,
  SoftwareInfo,
  Article,
  Organization,
  PropertyKeys,
  EntityProperty,
  CustomerRequest,
  RequestValidationResult,
  Approval,
  Attachment,
  AttachmentCreateResult,
  Comment,
  RequestNotificationSubscription,
  SlaInformation,
  CustomerRequestStatus,
  CustomerTransition,
  CSATFeedbackFull,
  RequestType,
  ServiceDesk,
  AttachTemporaryFile as AttachTemporaryFileModel,
  Queue,
  Issue,
  RequestTypePermissionCheckResponse,
  CustomerRequestCreateMeta,
  RequestTypeGroup,
} from './models';

export function createServiceDeskClient(clientConfig: ClientConfig | Client) {
  const client = createClient(clientConfig);

  const endpoints = {
    assets: {
      getAssetsWorkspaces: (
        parameters?: GetAssetsWorkspaces,
        options?: RequestOptions,
      ): PageRequest<Page<AssetsWorkspace>, 'values'> => assets.getAssetsWorkspaces(client, parameters, options),
      /**
       * @deprecated This endpoint is deprecated, please use /assets/workspace/. In this library that is
       *   `getAssetsWorkspaces`.
       */
      getInsightWorkspaces: (
        parameters?: GetInsightWorkspaces,
        options?: RequestOptions,
      ): PageRequest<Page<InsightWorkspace>, 'values'> => assets.getInsightWorkspaces(client, parameters, options),
    },
    customer: {
      createCustomer: (parameters: CreateCustomer, options?: RequestOptions): Promise<User> =>
        customer.createCustomer(client, parameters, options),
      createCustomerSkippingPermissionCheck: (
        parameters: CreateCustomerSkippingPermissionCheck,
        options?: RequestOptions,
      ): Promise<User> => customer.createCustomerSkippingPermissionCheck(client, parameters, options),
      revokePortalOnlyAccessForUser: (
        parameters: RevokePortalOnlyAccessForUser,
        options?: RequestOptions,
      ): Promise<void> => customer.revokePortalOnlyAccessForUser(client, parameters, options),
    },
    info: {
      getInfo: (options?: RequestOptions): Promise<SoftwareInfo> => info.getInfo(client, options),
    },
    knowledgebase: {
      getArticles: (parameters: GetArticles, options?: RequestOptions): PageRequest<Page<Article>, 'values'> =>
        knowledgebase.getArticles(client, parameters, options),
      viewArticle: (parameters: ViewArticle, options?: RequestOptions): Promise<string> =>
        knowledgebase.viewArticle(client, parameters, options),
    },
    organization: {
      getOrganizations: (
        parameters?: GetOrganizations,
        options?: RequestOptions,
      ): PageRequest<Page<Organization>, 'values'> => organization.getOrganizations(client, parameters, options),
      createOrganization: (parameters: CreateOrganization, options?: RequestOptions): Promise<Organization> =>
        organization.createOrganization(client, parameters, options),
      getOrganization: (parameters: GetOrganization, options?: RequestOptions): Promise<Organization> =>
        organization.getOrganization(client, parameters, options),
      deleteOrganization: (parameters: DeleteOrganization, options?: RequestOptions): Promise<void> =>
        organization.deleteOrganization(client, parameters, options),
      getPropertiesKeys: (parameters: GetPropertiesKeys, options?: RequestOptions): PageRequest<PropertyKeys, 'keys'> =>
        organization.getPropertiesKeys(client, parameters, options),
      getProperty: (parameters: GetProperty, options?: RequestOptions): Promise<EntityProperty> =>
        organization.getProperty(client, parameters, options),
      setProperty: (parameters: SetProperty, options?: RequestOptions): Promise<void> =>
        organization.setProperty(client, parameters, options),
      deleteProperty: (parameters: DeleteProperty, options?: RequestOptions): Promise<void> =>
        organization.deleteProperty(client, parameters, options),
      getUsersInOrganization: (
        parameters: GetUsersInOrganization,
        options?: RequestOptions,
      ): PageRequest<Page<User>, 'values'> => organization.getUsersInOrganization(client, parameters, options),
      addUsersToOrganization: (parameters: AddUsersToOrganization, options?: RequestOptions): Promise<void> =>
        organization.addUsersToOrganization(client, parameters, options),
      removeUsersFromOrganization: (parameters: RemoveUsersFromOrganization, options?: RequestOptions): Promise<void> =>
        organization.removeUsersFromOrganization(client, parameters, options),
      getServiceDeskOrganizations: (
        parameters: GetServiceDeskOrganizations,
        options?: RequestOptions,
      ): PageRequest<Page<Organization>, 'values'> =>
        organization.getServiceDeskOrganizations(client, parameters, options),
      addOrganization: (parameters: AddOrganization, options?: RequestOptions): Promise<void> =>
        organization.addOrganization(client, parameters, options),
      removeOrganization: (parameters: RemoveOrganization, options?: RequestOptions): Promise<void> =>
        organization.removeOrganization(client, parameters, options),
    },
    request: {
      getCustomerRequests: (
        parameters?: GetCustomerRequests,
        options?: RequestOptions,
      ): PageRequest<Page<CustomerRequest>, 'values'> => request.getCustomerRequests(client, parameters, options),
      createCustomerRequest: (parameters: CreateCustomerRequest, options?: RequestOptions): Promise<CustomerRequest> =>
        request.createCustomerRequest(client, parameters, options),
      validateCustomerRequest: (
        parameters: ValidateCustomerRequest,
        options?: RequestOptions,
      ): Promise<RequestValidationResult> => request.validateCustomerRequest(client, parameters, options),
      getCustomerRequestByIdOrKey: (
        parameters: GetCustomerRequestByIdOrKey,
        options?: RequestOptions,
      ): Promise<CustomerRequest> => request.getCustomerRequestByIdOrKey(client, parameters, options),
      getApprovals: (parameters: GetApprovals, options?: RequestOptions): PageRequest<Page<Approval>, 'values'> =>
        request.getApprovals(client, parameters, options),
      getApprovalById: (parameters: GetApprovalById, options?: RequestOptions): Promise<Approval> =>
        request.getApprovalById(client, parameters, options),
      answerApproval: (parameters: AnswerApproval, options?: RequestOptions): Promise<Approval> =>
        request.answerApproval(client, parameters, options),
      getAttachmentsForRequest: (
        parameters: GetAttachmentsForRequest,
        options?: RequestOptions,
      ): PageRequest<Page<Attachment>, 'values'> => request.getAttachmentsForRequest(client, parameters, options),
      createCommentWithAttachment: (
        parameters: CreateCommentWithAttachment,
        options?: RequestOptions,
      ): Promise<AttachmentCreateResult> => request.createCommentWithAttachment(client, parameters, options),
      getAttachmentContent: (parameters: GetAttachmentContent, options?: RequestOptions): Promise<Buffer> =>
        request.getAttachmentContent(client, parameters, options),
      getAttachmentThumbnail: (parameters: GetAttachmentThumbnail, options?: RequestOptions): Promise<Buffer> =>
        request.getAttachmentThumbnail(client, parameters, options),
      getRequestComments: (
        parameters: GetRequestComments,
        options?: RequestOptions,
      ): PageRequest<Page<Comment>, 'values'> => request.getRequestComments(client, parameters, options),
      createRequestComment: (parameters: CreateRequestComment, options?: RequestOptions): Promise<Comment> =>
        request.createRequestComment(client, parameters, options),
      getRequestCommentById: (parameters: GetRequestCommentById, options?: RequestOptions): Promise<Comment> =>
        request.getRequestCommentById(client, parameters, options),
      /** @experimental */
      getCommentAttachments: (
        parameters: GetCommentAttachments,
        options?: RequestOptions,
      ): PageRequest<Page<Attachment>, 'values'> => request.getCommentAttachments(client, parameters, options),
      getSubscriptionStatus: (
        parameters: GetSubscriptionStatus,
        options?: RequestOptions,
      ): Promise<RequestNotificationSubscription> => request.getSubscriptionStatus(client, parameters, options),
      subscribe: (parameters: Subscribe, options?: RequestOptions): Promise<void> =>
        request.subscribe(client, parameters, options),
      unsubscribe: (parameters: Unsubscribe, options?: RequestOptions): Promise<void> =>
        request.unsubscribe(client, parameters, options),
      getRequestParticipants: (
        parameters: GetRequestParticipants,
        options?: RequestOptions,
      ): PageRequest<Page<User>, 'values'> => request.getRequestParticipants(client, parameters, options),
      addRequestParticipants: (parameters: AddRequestParticipants, options?: RequestOptions): Promise<Page<User>> =>
        request.addRequestParticipants(client, parameters, options),
      removeRequestParticipants: (
        parameters: RemoveRequestParticipants,
        options?: RequestOptions,
      ): Promise<Page<User>> => request.removeRequestParticipants(client, parameters, options),
      getSlaInformation: (
        parameters: GetSlaInformation,
        options?: RequestOptions,
      ): PageRequest<Page<SlaInformation>, 'values'> => request.getSlaInformation(client, parameters, options),
      getSlaInformationById: (parameters: GetSlaInformationById, options?: RequestOptions): Promise<SlaInformation> =>
        request.getSlaInformationById(client, parameters, options),
      getCustomerRequestStatus: (
        parameters: GetCustomerRequestStatus,
        options?: RequestOptions,
      ): PageRequest<Page<CustomerRequestStatus>, 'values'> =>
        request.getCustomerRequestStatus(client, parameters, options),
      getCustomerTransitions: (
        parameters: GetCustomerTransitions,
        options?: RequestOptions,
      ): PageRequest<Page<CustomerTransition>, 'values'> => request.getCustomerTransitions(client, parameters, options),
      performCustomerTransition: (parameters: PerformCustomerTransition, options?: RequestOptions): Promise<void> =>
        request.performCustomerTransition(client, parameters, options),
      /** @experimental */
      getFeedback: (parameters: GetFeedback, options?: RequestOptions): Promise<CSATFeedbackFull> =>
        request.getFeedback(client, parameters, options),
      /** @experimental */
      submitFeedback: (parameters: SubmitFeedback, options?: RequestOptions): Promise<CSATFeedbackFull> =>
        request.submitFeedback(client, parameters, options),
      /** @experimental */
      deleteFeedback: (parameters: DeleteFeedback, options?: RequestOptions): Promise<void> =>
        request.deleteFeedback(client, parameters, options),
    },
    requesttype: {
      /** @experimental */
      getAllRequestTypes: (
        parameters?: GetAllRequestTypes,
        options?: RequestOptions,
      ): PageRequest<Page<RequestType>, 'values'> => requesttype.getAllRequestTypes(client, parameters, options),
    },
    servicedesk: {
      getServiceDesks: (
        parameters?: GetServiceDesks,
        options?: RequestOptions,
      ): PageRequest<Page<ServiceDesk>, 'values'> => servicedesk.getServiceDesks(client, parameters, options),
      getServiceDeskById: (parameters: GetServiceDeskById, options?: RequestOptions): Promise<ServiceDesk> =>
        servicedesk.getServiceDeskById(client, parameters, options),
      attachTemporaryFile: (
        parameters: AttachTemporaryFile,
        options?: RequestOptions,
      ): Promise<AttachTemporaryFileModel> => servicedesk.attachTemporaryFile(client, parameters, options),
      /** @experimental */
      getCustomers: (parameters: GetCustomers, options?: RequestOptions): PageRequest<Page<User>, 'values'> =>
        servicedesk.getCustomers(client, parameters, options),
      addCustomers: (parameters: AddCustomers, options?: RequestOptions): Promise<void> =>
        servicedesk.addCustomers(client, parameters, options),
      /** @experimental */
      removeCustomers: (parameters: RemoveCustomers, options?: RequestOptions): Promise<void> =>
        servicedesk.removeCustomers(client, parameters, options),
      /** @experimental */
      inviteCustomer: (parameters: InviteCustomer, options?: RequestOptions): Promise<void> =>
        servicedesk.inviteCustomer(client, parameters, options),
      addCustomersSkippingPermissionCheck: (
        parameters: AddCustomersSkippingPermissionCheck,
        options?: RequestOptions,
      ): Promise<void> => servicedesk.addCustomersSkippingPermissionCheck(client, parameters, options),
      getServiceDeskArticles: (
        parameters: GetServiceDeskArticles,
        options?: RequestOptions,
      ): PageRequest<Page<Article>, 'values'> => servicedesk.getServiceDeskArticles(client, parameters, options),
      getQueues: (parameters: GetQueues, options?: RequestOptions): PageRequest<Page<Queue>, 'values'> =>
        servicedesk.getQueues(client, parameters, options),
      getQueue: (parameters: GetQueue, options?: RequestOptions): Promise<Queue> =>
        servicedesk.getQueue(client, parameters, options),
      getIssuesInQueue: (parameters: GetIssuesInQueue, options?: RequestOptions): PageRequest<Page<Issue>, 'values'> =>
        servicedesk.getIssuesInQueue(client, parameters, options),
      getRequestTypes: (
        parameters: GetRequestTypes,
        options?: RequestOptions,
      ): PageRequest<Page<RequestType>, 'values'> => servicedesk.getRequestTypes(client, parameters, options),
      /** @experimental */
      createRequestType: (parameters: CreateRequestType, options?: RequestOptions): Promise<RequestType> =>
        servicedesk.createRequestType(client, parameters, options),
      /** @experimental */
      checkRequestTypePermissions: (
        parameters: CheckRequestTypePermissions,
        options?: RequestOptions,
      ): Promise<RequestTypePermissionCheckResponse> =>
        servicedesk.checkRequestTypePermissions(client, parameters, options),
      getRequestTypeById: (parameters: GetRequestTypeById, options?: RequestOptions): Promise<RequestType> =>
        servicedesk.getRequestTypeById(client, parameters, options),
      /** @experimental */
      deleteRequestType: (parameters: DeleteRequestType, options?: RequestOptions): Promise<void> =>
        servicedesk.deleteRequestType(client, parameters, options),
      getRequestTypeFields: (
        parameters: GetRequestTypeFields,
        options?: RequestOptions,
      ): PageRequest<CustomerRequestCreateMeta, 'requestTypeFields'> =>
        servicedesk.getRequestTypeFields(client, parameters, options),
      /** @experimental */
      getRequestTypePropertyKeys: (
        parameters: GetRequestTypePropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> => servicedesk.getRequestTypePropertyKeys(client, parameters, options),
      /** @experimental */
      getRequestTypeProperty: (parameters: GetRequestTypeProperty, options?: RequestOptions): Promise<EntityProperty> =>
        servicedesk.getRequestTypeProperty(client, parameters, options),
      /** @experimental */
      setRequestTypeProperty: (parameters: SetRequestTypeProperty, options?: RequestOptions): Promise<void> =>
        servicedesk.setRequestTypeProperty(client, parameters, options),
      /** @experimental */
      deleteRequestTypeProperty: (parameters: DeleteRequestTypeProperty, options?: RequestOptions): Promise<void> =>
        servicedesk.deleteRequestTypeProperty(client, parameters, options),
      getRequestTypeGroups: (
        parameters: GetRequestTypeGroups,
        options?: RequestOptions,
      ): PageRequest<Page<RequestTypeGroup>, 'values'> => servicedesk.getRequestTypeGroups(client, parameters, options),
    },
  };

  return {
    ...endpoints,
    /** @experimental */
    request: Object.assign(
      (issueIdOrKey: string) => ({
        ...resource(o => endpoints.request.getCustomerRequestByIdOrKey({ issueIdOrKey }, o)),
        comments: () => endpoints.request.getRequestComments({ issueIdOrKey }),
        comment: (commentId: number) =>
          resource(o => endpoints.request.getRequestCommentById({ issueIdOrKey, commentId }, o)),
      }),
      endpoints.request,
    ),
    /** @experimental */
    serviceDesk: (serviceDeskId: string) => ({
      ...resource(o => endpoints.servicedesk.getServiceDeskById({ serviceDeskId }, o)),
      requestTypes: () => endpoints.servicedesk.getRequestTypes({ serviceDeskId }),
    }),
  };
}

export type ServiceDeskClient = ReturnType<typeof createServiceDeskClient>;

import { fieldClient, type FieldConfig, type WithFields, type WithIssues, type WriteFields } from '#/core/customFields';
import { querySearch } from '#/core/querySearch';
import { resource } from '#/core/resource';
import { getMany, progressTask } from '#/core/bulk';
import { issueTools } from '#/core/issueOperations';
import * as agileSprint from '../agile/api/sprint';
import * as agileBacklog from '../agile/api/backlog';
import * as agileIssues from '../agile/api/issue';
import type { IssueMethod, IssuePageMethod } from '#/core/issueSelection';
import type { JqlQuery } from '#/core';
import { searchCollection, type IssueSearch } from '#/core/issueSearch';
import type { PageRequest } from '#/core/pageRequest';
import { type ClientConfig, type Client, type RequestOptions, createClient, type Buffer } from '#/core';
import * as agents from './api/agents';
import * as announcementBanner from './api/announcementBanner';
import * as issueCustomFieldConfigurationApps from './api/issueCustomFieldConfigurationApps';
import * as issueCustomFieldValuesApps from './api/issueCustomFieldValuesApps';
import * as jiraSettings from './api/jiraSettings';
import * as applicationRoles from './api/applicationRoles';
import * as issueAttachments from './api/issueAttachments';
import * as auditRecords from './api/auditRecords';
import * as avatars from './api/avatars';
import * as issueBulkOperations from './api/issueBulkOperations';
import * as issues from './api/issues';
import * as classificationLevels from './api/classificationLevels';
import * as issueComments from './api/issueComments';
import * as issueCommentProperties from './api/issueCommentProperties';
import * as projectComponents from './api/projectComponents';
import * as fieldSchemes from './api/fieldSchemes';
import * as timeTracking from './api/timeTracking';
import * as issueCustomFieldOptions from './api/issueCustomFieldOptions';
import * as dashboards from './api/dashboards';
import * as appDataPolicies from './api/appDataPolicies';
import * as jiraExpressions from './api/jiraExpressions';
import * as issueFields from './api/issueFields';
import * as issueCustomFieldAssociations from './api/issueCustomFieldAssociations';
import * as issueCustomFieldContexts from './api/issueCustomFieldContexts';
import * as screens from './api/screens';
import * as issueCustomFieldOptionsApps from './api/issueCustomFieldOptionsApps';
import * as filters from './api/filters';
import * as filterSharing from './api/filterSharing';
import * as issuePanels from './api/issuePanels';
import * as groups from './api/groups';
import * as groupAndUserPicker from './api/groupAndUserPicker';
import * as licenseMetrics from './api/licenseMetrics';
import * as jql from './api/jql';
import * as issueSearch from './api/issueSearch';
import * as issueProperties from './api/issueProperties';
import * as issueWatchers from './api/issueWatchers';
import * as issueRemoteLinks from './api/issueRemoteLinks';
import * as issueVotes from './api/issueVotes';
import * as issueWorklogs from './api/issueWorklogs';
import * as issueWorklogProperties from './api/issueWorklogProperties';
import * as issueLinks from './api/issueLinks';
import * as issueLinkTypes from './api/issueLinkTypes';
import * as issueSecuritySchemes from './api/issueSecuritySchemes';
import * as issueSecurityLevel from './api/issueSecurityLevel';
import * as issueTypes from './api/issueTypes';
import * as issueTypeProperties from './api/issueTypeProperties';
import * as issueTypeSchemes from './api/issueTypeSchemes';
import * as issueTypeScreenSchemes from './api/issueTypeScreenSchemes';
import * as jqlFunctionsApps from './api/jqlFunctionsApps';
import * as labels from './api/labels';
import * as permissions from './api/permissions';
import * as myself from './api/myself';
import * as issueNotificationSchemes from './api/issueNotificationSchemes';
import * as permissionSchemes from './api/permissionSchemes';
import * as plans from './api/plans';
import * as teamsInPlan from './api/teamsInPlan';
import * as policies from './api/policies';
import * as issuePriorities from './api/issuePriorities';
import * as prioritySchemes from './api/prioritySchemes';
import * as projects from './api/projects';
import * as projectTemplates from './api/projectTemplates';
import * as projectTypes from './api/projectTypes';
import * as projectAvatars from './api/projectAvatars';
import * as projectClassificationLevels from './api/projectClassificationLevels';
import * as projectFeatures from './api/projectFeatures';
import * as projectProperties from './api/projectProperties';
import * as projectRoles from './api/projectRoles';
import * as projectRoleActors from './api/projectRoleActors';
import * as projectVersions from './api/projectVersions';
import * as projectEmail from './api/projectEmail';
import * as projectPermissionSchemes from './api/projectPermissionSchemes';
import * as projectCategories from './api/projectCategories';
import * as projectKeyAndNameValidation from './api/projectKeyAndNameValidation';
import * as issueRedaction from './api/issueRedaction';
import * as issueResolutions from './api/issueResolutions';
import * as screenTabs from './api/screenTabs';
import * as screenTabFields from './api/screenTabFields';
import * as screenSchemes from './api/screenSchemes';
import * as serverInfo from './api/serverInfo';
import * as issueNavigatorSettings from './api/issueNavigatorSettings';
import * as workflowStatuses from './api/workflowStatuses';
import * as workflowStatusCategories from './api/workflowStatusCategories';
import * as status from './api/status';
import * as tasks from './api/tasks';
import * as uiModificationsApps from './api/uiModificationsApps';
import * as users from './api/users';
import * as userSearch from './api/userSearch';
import * as userProperties from './api/userProperties';
import * as webhooks from './api/webhooks';
import * as workflows from './api/workflows';
import * as workflowTransitionRules from './api/workflowTransitionRules';
import * as workflowSchemes from './api/workflowSchemes';
import * as workflowSchemeProjectAssociations from './api/workflowSchemeProjectAssociations';
import * as workflowSchemeDrafts from './api/workflowSchemeDrafts';
import * as appProperties from './api/appProperties';
import * as dynamicModules from './api/dynamicModules';
import * as appMigration from './api/appMigration';
import * as migrationOfConnectModulesToForge from './api/migrationOfConnectModulesToForge';
import * as serviceRegistry from './api/serviceRegistry';
import * as api from './api/api';
import type {
  StartAgentSessionsBatch,
  StartAgentForIssues,
  SearchAgentSessions,
  GetRepositories,
  SetBanner,
  GetCustomFieldConfigurations,
  GetCustomFieldConfiguration,
  UpdateCustomFieldConfiguration,
  UpdateMultipleCustomFieldValues,
  UpdateCustomFieldValue,
  GetApplicationProperty,
  SetApplicationProperty,
  GetApplicationRole,
  GetAttachmentContent,
  GetAttachmentThumbnail,
  GetAttachment,
  RemoveAttachment,
  GetReadableAttachmentArchiveMetadata,
  GetRawAttachmentArchiveMetadata,
  AddAttachment,
  GetAuditRecords,
  GetAllSystemAvatars,
  GetAvatars,
  StoreAvatar,
  DeleteAvatar,
  GetAvatarImageByType,
  GetAvatarImageByID,
  GetAvatarImageByOwner,
  SubmitBulkDelete,
  GetBulkEditableFields,
  SubmitBulkEdit,
  SubmitBulkMove,
  GetAvailableTransitions,
  SubmitBulkTransition,
  SubmitBulkUnwatch,
  SubmitBulkWatch,
  GetBulkOperationProgress,
  GetBulkChangelogs,
  CreateIssue,
  ArchiveIssuesByJql,
  ArchiveIssues,
  CreateIssues,
  BulkFetchIssues,
  GetCreateIssueMetaIssueTypes,
  GetCreateIssueMetaIssueTypeId,
  GetIssueAdfLimitReport,
  GetIssueLimitReport,
  UnarchiveIssues,
  GetIssue,
  EditIssue,
  DeleteIssue,
  AssignIssue,
  GetChangeLogs,
  GetChangeLogsByIds,
  GetEditIssueMeta,
  Notify,
  GetTransitions,
  DoTransition,
  ExportArchivedIssues,
  GetDataClassificationLevels,
  GetCommentsByIds,
  GetComments,
  AddComment,
  GetComment,
  LegacyUpdateComment,
  UpdateComment,
  DeleteComment,
  GetCommentPropertyKeys,
  GetCommentProperty,
  SetCommentProperty,
  DeleteCommentProperty,
  FindComponentsForProjects,
  CreateComponent,
  GetComponent,
  UpdateComponent,
  DeleteComponent,
  GetComponentRelatedIssues,
  GetProjectComponentsPaginated,
  GetProjectComponents,
  GetFieldAssociationSchemes,
  CreateFieldAssociationScheme,
  UpdateFieldsAssociatedWithSchemes,
  RemoveFieldsAssociatedWithSchemes,
  UpdateFieldAssociationSchemeItemParameters,
  RemoveFieldAssociationSchemeItemParameters,
  GetProjectsWithFieldSchemes,
  AssociateProjectsToFieldAssociationSchemes,
  GetFieldAssociationScheme,
  UpdateFieldAssociationScheme,
  DeleteFieldAssociationScheme,
  CloneFieldAssociationScheme,
  SearchFieldAssociationSchemeFields,
  GetFieldAssociationSchemeItemParameters,
  SearchFieldAssociationSchemeProjects,
  SelectTimeTrackingImplementation,
  SetSharedTimeTrackingConfiguration,
  GetCustomFieldOption,
  GetOptionsForContext,
  CreateCustomFieldOption,
  UpdateCustomFieldOption,
  ReorderCustomFieldOptions,
  DeleteCustomFieldOption,
  ReplaceCustomFieldOption,
  GetAllDashboards,
  CreateDashboard,
  BulkEditDashboards,
  GetDashboardsPaginated,
  GetDashboardGadgets,
  AddGadget,
  UpdateGadget,
  RemoveGadget,
  GetDashboardItemPropertyKeys,
  GetDashboardItemProperty,
  SetDashboardItemProperty,
  DeleteDashboardItemProperty,
  GetDashboard,
  UpdateDashboard,
  DeleteDashboard,
  CopyDashboard,
  GetPolicies,
  AnalyseExpression,
  EvaluateExpression,
  CreateCustomField,
  GetFieldsPaginated,
  GetTrashedFieldsPaginated,
  UpdateCustomField,
  GetFieldProjectAssociations,
  DeleteCustomField,
  RestoreCustomField,
  TrashCustomField,
  GetProjectFields,
  CreateAssociations,
  RemoveAssociations,
  GetContextsForField,
  CreateCustomFieldContext,
  GetContextDefaultValues,
  SetContextDefaultValues,
  GetIssueTypeMappingsForContexts,
  GetCustomFieldContextsForProjectsAndIssueTypes,
  GetProjectContextMapping,
  UpdateCustomFieldContext,
  DeleteCustomFieldContext,
  AddIssueTypesToContext,
  RemoveIssueTypesFromContext,
  AssignProjectsToCustomFieldContext,
  RemoveCustomFieldContextFromProjects,
  GetScreensForField,
  GetScreens,
  CreateScreen,
  AddFieldToDefaultScreen,
  UpdateScreen,
  DeleteScreen,
  GetAvailableScreenFields,
  GetAllIssueFieldOptions,
  CreateIssueFieldOption,
  GetSelectableIssueFieldOptions,
  GetVisibleIssueFieldOptions,
  GetIssueFieldOption,
  UpdateIssueFieldOption,
  DeleteIssueFieldOption,
  ReplaceIssueFieldOption,
  CreateFilter,
  GetFavouriteFilters,
  GetMyFilters,
  GetFiltersPaginated,
  GetFilter,
  UpdateFilter,
  DeleteFilter,
  GetColumns,
  SetColumns,
  ResetColumns,
  SetFavouriteForFilter,
  DeleteFavouriteForFilter,
  ChangeFilterOwner,
  SetDefaultShareScope,
  GetSharePermissions,
  AddSharePermission,
  GetSharePermission,
  DeleteSharePermission,
  BulkPinUnpinProjectsAsync,
  GetBulkPinStatus,
  CreateGroup,
  RemoveGroup,
  BulkGetGroups,
  GetUsersFromGroup,
  AddUserToGroup,
  RemoveUserFromGroup,
  FindGroups,
  FindUsersAndGroups,
  GetApproximateApplicationLicenseCount,
  GetAuditEntries,
  GetAutoCompletePost,
  GetFieldAutoCompleteForQueryString,
  ParseJqlQueries,
  MigrateQueries,
  SanitiseJqlQueries,
  GetIssuePickerResource,
  MatchIssues,
  CountIssues,
  SearchIssues,
  SearchIssuesPost,
  BulkSetIssuesPropertiesList,
  BulkSetIssuePropertiesByIssue,
  BulkSetIssueProperty,
  BulkDeleteIssueProperty,
  GetIssuePropertyKeys,
  GetIssueProperty,
  SetIssueProperty,
  DeleteIssueProperty,
  GetIsWatchingIssueBulk,
  GetIssueWatchers,
  AddWatcher,
  RemoveWatcher,
  GetRemoteIssueLinks,
  CreateOrUpdateRemoteIssueLink,
  DeleteRemoteIssueLinkByGlobalId,
  GetRemoteIssueLinkById,
  UpdateRemoteIssueLink,
  DeleteRemoteIssueLinkById,
  GetVotes,
  AddVote,
  RemoveVote,
  GetIssueWorklog,
  AddWorklog,
  BulkDeleteWorklogs,
  BulkMoveWorklogs,
  GetWorklog,
  UpdateWorklog,
  DeleteWorklog,
  GetIdsOfWorklogsDeletedSince,
  GetWorklogsForIds,
  GetIdsOfWorklogsModifiedSince,
  GetWorklogPropertyKeys,
  GetWorklogProperty,
  SetWorklogProperty,
  DeleteWorklogProperty,
  LinkIssues,
  GetIssueLink,
  DeleteIssueLink,
  CreateIssueLinkType,
  GetIssueLinkType,
  UpdateIssueLinkType,
  DeleteIssueLinkType,
  CreateIssueSecurityScheme,
  GetSecurityLevels,
  SetDefaultSecurityLevels,
  GetSecurityLevelMembers,
  SearchProjectsUsingSecuritySchemes,
  AssignSecuritySchemeToProject,
  SearchSecuritySchemes,
  GetIssueSecurityScheme,
  UpdateIssueSecurityScheme,
  DeleteIssueSecurityScheme,
  AddSecurityLevel,
  UpdateSecurityLevel,
  RemoveSecurityLevel,
  AddSecurityLevelMembers,
  RemoveMemberFromSecurityLevel,
  GetIssueSecurityLevelMembers,
  GetIssueSecurityLevel,
  CreateIssueType,
  GetIssueTypesForProject,
  GetIssueType,
  UpdateIssueType,
  DeleteIssueType,
  GetAlternativeIssueTypes,
  CreateIssueTypeAvatar,
  GetIssueTypePropertyKeys,
  GetIssueTypeProperty,
  SetIssueTypeProperty,
  DeleteIssueTypeProperty,
  GetAllIssueTypeSchemes,
  CreateIssueTypeScheme,
  GetIssueTypeSchemesMapping,
  GetIssueTypeSchemeForProjects,
  AssignIssueTypeSchemeToProject,
  UpdateIssueTypeScheme,
  DeleteIssueTypeScheme,
  AddIssueTypesToIssueTypeScheme,
  ReorderIssueTypesInIssueTypeScheme,
  RemoveIssueTypeFromIssueTypeScheme,
  GetIssueTypeScreenSchemes,
  CreateIssueTypeScreenScheme,
  GetIssueTypeScreenSchemeMappings,
  GetIssueTypeScreenSchemeProjectAssociations,
  AssignIssueTypeScreenSchemeToProject,
  UpdateIssueTypeScreenScheme,
  DeleteIssueTypeScreenScheme,
  AppendMappingsForIssueTypeScreenScheme,
  UpdateDefaultScreenScheme,
  RemoveMappingsFromIssueTypeScreenScheme,
  GetProjectsForIssueTypeScreenScheme,
  GetPrecomputations,
  UpdatePrecomputations,
  GetPrecomputationsByID,
  GetAllLabels,
  GetMyPermissions,
  GetBulkPermissions,
  GetPermittedProjects,
  GetPreference,
  SetPreference,
  RemovePreference,
  GetCurrentUser,
  GetNotificationSchemes,
  CreateNotificationScheme,
  GetNotificationSchemeToProjectMappings,
  GetNotificationScheme,
  UpdateNotificationScheme,
  AddNotifications,
  DeleteNotificationScheme,
  RemoveNotificationFromNotificationScheme,
  GetAllPermissionSchemes,
  CreatePermissionScheme,
  GetPermissionScheme,
  UpdatePermissionScheme,
  DeletePermissionScheme,
  GetPermissionSchemeGrants,
  CreatePermissionGrant,
  GetPermissionSchemeGrant,
  DeletePermissionSchemeEntity,
  GetPlans,
  CreatePlan,
  GetPlan,
  UpdatePlan,
  ArchivePlan,
  DuplicatePlan,
  TrashPlan,
  GetTeams,
  AddAtlassianTeam,
  GetAtlassianTeam,
  UpdateAtlassianTeam,
  RemoveAtlassianTeam,
  CreatePlanOnlyTeam,
  GetPlanOnlyTeam,
  UpdatePlanOnlyTeam,
  DeletePlanOnlyTeam,
  ListPolicies,
  GetPolicyState,
  SetProjectPolicies,
  GetProjectRules,
  ValidatePolicyApplication,
  AddPolicyToProjects,
  RemovePolicyFromProjects,
  CreatePriority,
  SetDefaultPriority,
  MovePriorities,
  SearchPriorities,
  GetPriority,
  UpdatePriority,
  DeletePriority,
  GetPrioritySchemes,
  CreatePriorityScheme,
  GetSuggestedPrioritiesForMappings,
  GetAvailablePrioritiesByPriorityScheme,
  UpdatePriorityScheme,
  DeletePriorityScheme,
  GetPrioritiesByPriorityScheme,
  GetProjectsByPriorityScheme,
  CreateProject,
  GetRecentProjects,
  SearchProjects,
  GetProject,
  UpdateProject,
  DeleteProject,
  ArchiveProject,
  DeleteProjectAsync,
  RestoreProject,
  GetAllStatuses,
  GetHierarchy,
  GetNotificationSchemeForProject,
  CreateProjectWithCustomTemplate,
  EditTemplate,
  GetLiveProjectTemplate,
  RemoveTemplate,
  SaveTemplate,
  GetProjectTypeByKey,
  GetAccessibleProjectTypeByKey,
  UpdateProjectAvatar,
  DeleteProjectAvatar,
  CreateProjectAvatar,
  GetAllProjectAvatars,
  GetProjectClassificationConfig,
  GetDefaultProjectClassification,
  UpdateDefaultProjectClassification,
  RemoveDefaultProjectClassification,
  GetFeaturesForProject,
  ToggleFeatureForProject,
  GetProjectPropertyKeys,
  GetProjectProperty,
  SetProjectProperty,
  DeleteProjectProperty,
  GetProjectRoles,
  GetProjectRole,
  GetProjectRoleDetails,
  CreateProjectRole,
  GetProjectRoleById,
  PartialUpdateProjectRole,
  FullyUpdateProjectRole,
  DeleteProjectRole,
  AddActorUsers,
  SetActors,
  DeleteActor,
  GetProjectRoleActorsForRole,
  AddProjectRoleActorsToRole,
  DeleteProjectRoleActorsFromRole,
  GetProjectVersionsPaginated,
  GetProjectVersions,
  CreateVersion,
  GetVersion,
  UpdateVersion,
  MergeVersions,
  MoveVersion,
  GetVersionRelatedIssues,
  GetRelatedWork,
  CreateRelatedWork,
  UpdateRelatedWork,
  DeleteAndReplaceVersion,
  GetVersionUnresolvedIssues,
  DeleteRelatedWork,
  GetProjectEmail,
  UpdateProjectEmail,
  GetProjectIssueSecurityScheme,
  GetAssignedPermissionScheme,
  AssignPermissionScheme,
  GetSecurityLevelsForProject,
  CreateProjectCategory,
  GetProjectCategoryById,
  UpdateProjectCategory,
  RemoveProjectCategory,
  ValidateProjectKey,
  GetValidProjectKey,
  GetValidProjectName,
  Redact,
  GetRedactionStatus,
  CreateResolution,
  SetDefaultResolution,
  MoveResolutions,
  SearchResolutions,
  GetResolution,
  UpdateResolution,
  DeleteResolution,
  GetTabsForScreens,
  GetAllScreenTabs,
  AddScreenTab,
  RenameScreenTab,
  DeleteScreenTab,
  MoveScreenTab,
  GetAllScreenTabFields,
  AddScreenTabField,
  RemoveScreenTabField,
  MoveScreenTabField,
  GetScreenSchemes,
  CreateScreenScheme,
  UpdateScreenScheme,
  DeleteScreenScheme,
  SetIssueNavigatorDefaultColumns,
  GetStatus,
  GetStatusCategory,
  GetStatusesById,
  CreateStatuses,
  UpdateStatuses,
  DeleteStatusesById,
  GetStatusesByName,
  SearchStatuses,
  GetProjectIssueTypeUsagesForStatus,
  GetProjectUsagesForStatus,
  GetWorkflowUsagesForStatus,
  GetTask,
  CancelTask,
  GetUiModifications,
  CreateUiModification,
  UpdateUiModification,
  DeleteUiModification,
  GetUser,
  CreateUser,
  RemoveUser,
  BulkGetUsers,
  GetAccountIdsForUsers,
  GetUserDefaultColumns,
  SetUserColumns,
  ResetUserColumns,
  GetUserEmail,
  GetUserEmailBulk,
  GetUserGroups,
  GetAllUsersDefault,
  GetAllUsers,
  FindBulkAssignableUsers,
  FindAssignableUsers,
  FindUsersWithAllPermissions,
  FindUsersForPicker,
  FindUsers,
  FindUsersByQuery,
  FindUserKeysByQuery,
  FindUsersWithBrowsePermission,
  GetUserPropertyKeys,
  GetUserProperty,
  SetUserProperty,
  DeleteUserProperty,
  GetDynamicWebhooksForApp,
  RegisterDynamicWebhooks,
  DeleteWebhookById,
  GetFailedWebhooks,
  RefreshWebhooks,
  ReadWorkflowFromHistory,
  ListWorkflowHistory,
  DeleteInactiveWorkflow,
  GetWorkflowProjectIssueTypeUsages,
  GetProjectUsagesForWorkflow,
  GetWorkflowSchemeUsagesForWorkflow,
  ReadWorkflows,
  WorkflowCapabilities,
  CopyWorkflow,
  CreateWorkflows,
  ValidateCreateWorkflows,
  ReadWorkflowPreviews,
  SearchWorkflows,
  UpdateWorkflows,
  ValidateUpdateWorkflows,
  GetWorkflowTransitionRuleConfigurations,
  UpdateWorkflowTransitionRuleConfigurations,
  DeleteWorkflowTransitionRuleConfigurations,
  GetAllWorkflowSchemes,
  CreateWorkflowScheme,
  SwitchWorkflowSchemeForProject,
  ReadWorkflowSchemes,
  UpdateSchemes,
  GetRequiredWorkflowSchemeMappings,
  GetWorkflowScheme,
  UpdateWorkflowScheme,
  DeleteWorkflowScheme,
  GetDefaultWorkflow,
  UpdateDefaultWorkflow,
  DeleteDefaultWorkflow,
  GetWorkflowSchemeIssueType,
  SetWorkflowSchemeIssueType,
  DeleteWorkflowSchemeIssueType,
  GetWorkflow,
  UpdateWorkflowMapping,
  DeleteWorkflowMapping,
  GetProjectUsagesForWorkflowScheme,
  GetWorkflowSchemeProjectAssociations,
  AssignSchemeToProject,
  CreateWorkflowSchemeDraftFromParent,
  GetWorkflowSchemeDraft,
  UpdateWorkflowSchemeDraft,
  DeleteWorkflowSchemeDraft,
  GetDraftDefaultWorkflow,
  UpdateDraftDefaultWorkflow,
  DeleteDraftDefaultWorkflow,
  GetWorkflowSchemeDraftIssueType,
  SetWorkflowSchemeDraftIssueType,
  DeleteWorkflowSchemeDraftIssueType,
  PublishDraftWorkflowScheme,
  GetDraftWorkflow,
  UpdateDraftWorkflowMapping,
  DeleteDraftWorkflowMapping,
  GetAddonProperties,
  GetAddonProperty,
  PutAddonProperty,
  DeleteAddonProperty,
  GetForgeAppProperty,
  PutForgeAppProperty,
  DeleteForgeAppProperty,
  RegisterModules,
  RemoveModules,
  UpdateIssueFields,
  UpdateEntityPropertiesValue,
  WorkflowRuleSearch,
  FetchMigrationTask,
  SubmitTask,
  GetServices,
  GetWorklogsByIssueIdAndWorklogId,
} from './parameters';
import type {
  BulkAgentSessionsResponse,
  AgentSessionSearchResponse,
  AgentSessionRepositories,
  AnnouncementBannerConfiguration,
  Page,
  BulkContextualConfiguration,
  ContextualConfiguration,
  ApplicationProperty,
  Configuration,
  ApplicationRole,
  AttachmentSettings,
  AttachmentMetadata,
  AttachmentArchiveMetadataReadable,
  AttachmentArchiveImpl,
  Attachment,
  AuditRecords,
  SystemAvatars,
  Avatars,
  Avatar,
  SubmittedBulkOperation,
  BulkEditGetFields,
  BulkTransitionGetAvailableTransitions,
  BulkOperationProgress,
  BulkChangelogResponse,
  IssueEvent,
  CreatedIssue,
  IssueArchivalSyncResponse,
  CreatedIssues,
  BulkIssueResults,
  PageOfCreateMetaIssueTypes,
  PageOfCreateMetaIssueTypeWithField,
  IssueLimitReportResponse,
  Issue,
  Changelog,
  PageOfChangelogs,
  IssueUpdateMetadata,
  Transitions,
  ExportArchivedIssuesTaskProgressResponse,
  DataClassificationLevels,
  Comment,
  PageOfComments,
  PropertyKeys,
  EntityProperty,
  Component,
  ProjectComponent,
  ComponentIssuesCount,
  ComponentWithIssueCount,
  GetFieldAssociationSchemeResponse,
  CreateFieldAssociationSchemeResponse,
  FieldSchemeToFieldsResponse,
  MinimalFieldSchemeToFieldsResponse,
  UpdateFieldSchemeParametersResponse,
  RemoveFieldParametersResult,
  GetProjectsWithFieldSchemesResponse,
  FieldSchemeToProjectsResponse,
  GetFieldAssociationSchemeByIdResponse,
  UpdateFieldAssociationSchemeResponse,
  DeleteFieldAssociationSchemeResponse,
  FieldAssociationSchemeFieldSearchResult,
  GetFieldAssociationParametersResponse,
  FieldAssociationSchemeProjectSearchResult,
  TimeTrackingProvider,
  TimeTrackingConfiguration,
  CustomFieldOption,
  CustomFieldContextOption,
  CustomFieldCreatedContextOptionsList,
  CustomFieldUpdatedContextOptionsList,
  TaskProgressRemoveOptionFromIssuesResult,
  PageOfDashboards,
  Dashboard,
  BulkEditShareableEntityResponse,
  AvailableDashboardGadgetsResponse,
  DashboardGadgetResponse,
  DashboardGadget,
  WorkspaceDataPolicy,
  ProjectDataPolicies,
  JiraExpressionsAnalysis,
  JExpEvaluateJiraExpressionResult,
  FieldDetails,
  Field,
  FieldProjectAssociation,
  TaskProgressObject,
  ProjectField,
  CustomFieldContext,
  CreateCustomFieldContext as CreateCustomFieldContextModel,
  ContextDefaultValues,
  IssueTypeToContextMapping,
  ContextForProjectAndIssueType,
  CustomFieldContextProjectMapping,
  ScreenWithTab,
  Screen,
  ScreenableField,
  IssueFieldOption,
  Filter,
  FilterDetails,
  ColumnItem,
  DefaultShareScope,
  SharePermission,
  ForgePanelProjectPinAsyncResponse,
  ForgePanelProjectPinStatusResponse,
  Group,
  GroupDetails,
  UserDetails,
  FoundGroups,
  FoundUsersAndGroups,
  License,
  LicenseMetric,
  AuditPage,
  JQLReferenceData,
  AutoCompleteSuggestions,
  ParsedJqlQueries,
  ConvertedJQLQueries,
  SanitizedJqlQueries,
  IssuePickerSuggestions,
  IssueMatches,
  JQLCountResults,
  SearchAndReconcileResults,
  BulkIssueIsWatching,
  Watchers,
  GetRemoteIssueLinks as GetRemoteIssueLinksModel,
  RemoteIssueLinkIdentifies,
  RemoteIssueLink,
  Votes,
  PageOfWorklogs,
  Worklog,
  ChangedWorklogs,
  IssueLink,
  IssueLinkTypes,
  IssueLinkType,
  SecuritySchemes,
  SecuritySchemeId,
  SecurityLevel,
  SecurityLevelMember,
  IssueSecuritySchemeToProjectMapping,
  SecuritySchemeWithProjects,
  SecurityScheme,
  IssueSecurityLevelMember,
  IssueTypeDetails,
  IssueTypeScheme,
  IssueTypeSchemeID,
  IssueTypeSchemeMapping,
  IssueTypeSchemeProjects,
  IssueTypeScreenScheme,
  IssueTypeScreenSchemeId,
  IssueTypeScreenSchemeItem,
  IssueTypeScreenSchemesProjects,
  ProjectDetails,
  JqlFunctionPrecomputation,
  JqlFunctionPrecomputationGetByIdResponse,
  PageString,
  Permissions,
  BulkPermissionGrants,
  PermittedProjects,
  Locale,
  DashboardUser,
  NotificationScheme,
  NotificationSchemeId,
  NotificationSchemeAndProjectMapping,
  PermissionSchemes,
  PermissionScheme,
  PermissionGrants,
  PermissionGrant,
  PageWithCursorGetPlanResponseForPage,
  GetPlanResponse,
  PageWithCursorGetTeamResponseForPage,
  GetAtlassianTeamResponse,
  GetPlanOnlyTeamResponse,
  PolicySummaryResponse,
  StatePolicyDocument,
  StatePolicyRule,
  BulkPolicyOperationResponse,
  PriorityId,
  Priority,
  PrioritySchemeWithPaginatedPrioritiesAndProjects,
  PrioritySchemeId,
  PriorityWithSequence,
  UpdatePrioritySchemeResponse,
  Project,
  ProjectIdentifiers,
  IssueTypeWithStatus,
  ProjectIssueTypeHierarchy,
  ProjectTemplateModel,
  SaveTemplateResponse,
  ProjectType,
  ProjectAvatars,
  ContainerForProjectFeatures,
  GetProjectRoles as GetProjectRolesModel,
  ProjectRole,
  ProjectRoleDetails,
  Version,
  VersionIssueCounts,
  VersionRelatedWork,
  VersionUnresolvedIssuesCount,
  ProjectEmailAddress,
  ProjectIssueSecurityLevels,
  ProjectCategory,
  UpdatedProjectCategory,
  ErrorCollection,
  RedactionJobStatusResponse,
  ResolutionId,
  ResolutionJson,
  Resolution,
  ScreenTabPage,
  ScreenableTab,
  ScreenScheme,
  ScreenSchemeId,
  ServerInformation,
  StatusDetails,
  StatusCategory,
  JiraStatus,
  PageOfStatuses,
  StatusProjectIssueTypeUsageDTO,
  StatusProjectUsageDTO,
  StatusWorkflowUsageDTO,
  UiModificationDetails,
  UiModificationIdentifiers,
  UserMigration,
  UnrestrictedUserEmail,
  GroupName,
  FoundUsers,
  UserKey,
  Webhook,
  ContainerForRegisteredWebhooks,
  FailedWebhooks,
  WebhooksExpirationDate,
  WorkflowHistoryReadResponseDTO,
  WorkflowHistoryListResponseDTO,
  WorkflowProjectIssueTypeUsageDTO,
  WorkflowProjectUsageDTO,
  WorkflowSchemeUsageDTO,
  WorkflowReadResponse,
  WorkflowCapabilities as WorkflowCapabilitiesModel,
  WorkflowCreateResponse,
  WorkflowValidationErrorList,
  DefaultWorkflowEditorResponse,
  WorkflowPreviewResponse,
  WorkflowSearchResponse,
  WorkflowUpdateResponse,
  WorkflowTransitionRules,
  WorkflowTransitionRulesUpdateErrors,
  WorkflowScheme,
  WorkflowSchemeReadResponse,
  WorkflowSchemeUpdateRequiredMappingsResponse,
  DefaultWorkflow,
  IssueTypeWorkflowMapping,
  IssueTypesWorkflowMapping,
  WorkflowSchemeProjectUsageDTO,
  ContainerOfWorkflowSchemeAssociations,
  OperationMessage,
  GetForgeAppPropertyKeys,
  GetForgeAppProperty as GetForgeAppPropertyModel,
  ConnectModules,
  WorkflowRulesSearchDetails,
  TaskProgress,
  ServiceRegistry,
  BulkWorklogKeyResponse,
} from './models';

type UpdateCommentMethod = {
  /** @deprecated Pass body, visibility and properties directly alongside issueIdOrKey and id. */
  (parameters: LegacyUpdateComment, options?: RequestOptions): Promise<Comment>;
  (parameters: UpdateComment, options?: RequestOptions): Promise<Comment>;
};

function createEndpoints<F extends object = {}>(clientConfig: (ClientConfig | Client) & FieldConfig<F>) {
  const { client, customFields, jql: query } = fieldClient<F>(createClient(clientConfig), clientConfig, false);
  const updateComment: UpdateCommentMethod = (parameters: UpdateComment, options?: RequestOptions) =>
    issueComments.updateComment(client, parameters, options);

  const endpoints = {
    /** @experimental */
    customFields,
    /** @experimental */
    search: querySearch<WithFields<Issue, F>, true>(
      (
        jql: JqlQuery | string,
        options?: RequestOptions,
        fields: string[] = ['summary'],
      ): IssueSearch<WithFields<Issue, F>, true> =>
        searchCollection<Issue, SearchAndReconcileResults>(
          maxResults => issueSearch.searchIssuesPost(client, { jql, maxResults, fields }, options),
          { estimate: async () => (await issueSearch.countIssues(client, { jql }, options)).count },
        ) as IssueSearch<WithFields<Issue, F>, true>,
    ),
    agents: {
      /** @experimental */
      startAgentSessionsBatch: (
        parameters: StartAgentSessionsBatch,
        options?: RequestOptions,
      ): Promise<BulkAgentSessionsResponse> => agents.startAgentSessionsBatch(client, parameters, options),
      /** @experimental */
      startAgentForIssues: (
        parameters: StartAgentForIssues,
        options?: RequestOptions,
      ): Promise<BulkAgentSessionsResponse> => agents.startAgentForIssues(client, parameters, options),
      /** @experimental */
      searchAgentSessions: (
        parameters: SearchAgentSessions,
        options?: RequestOptions,
      ): PageRequest<AgentSessionSearchResponse, 'workItems'> =>
        agents.searchAgentSessions(client, parameters, options),
      /** @experimental */
      getRepositories: (parameters: GetRepositories, options?: RequestOptions): Promise<AgentSessionRepositories> =>
        agents.getRepositories(client, parameters, options),
    },
    announcementBanner: {
      getBanner: (options?: RequestOptions): Promise<AnnouncementBannerConfiguration> =>
        announcementBanner.getBanner(client, options),
      setBanner: (parameters: SetBanner, options?: RequestOptions): Promise<void> =>
        announcementBanner.setBanner(client, parameters, options),
    },
    issueCustomFieldConfigurationApps: {
      /** @experimental */
      getCustomFieldConfigurations: (
        parameters: GetCustomFieldConfigurations,
        options?: RequestOptions,
      ): PageRequest<Page<BulkContextualConfiguration>, 'values'> =>
        issueCustomFieldConfigurationApps.getCustomFieldConfigurations(client, parameters, options),
      getCustomFieldConfiguration: (
        parameters: GetCustomFieldConfiguration,
        options?: RequestOptions,
      ): PageRequest<Page<ContextualConfiguration>, 'values'> =>
        issueCustomFieldConfigurationApps.getCustomFieldConfiguration(client, parameters, options),
      updateCustomFieldConfiguration: (
        parameters: UpdateCustomFieldConfiguration,
        options?: RequestOptions,
      ): Promise<void> => issueCustomFieldConfigurationApps.updateCustomFieldConfiguration(client, parameters, options),
    },
    issueCustomFieldValuesApps: {
      updateMultipleCustomFieldValues: (
        parameters: UpdateMultipleCustomFieldValues,
        options?: RequestOptions,
      ): Promise<void> => issueCustomFieldValuesApps.updateMultipleCustomFieldValues(client, parameters, options),
      updateCustomFieldValue: (parameters: UpdateCustomFieldValue, options?: RequestOptions): Promise<void> =>
        issueCustomFieldValuesApps.updateCustomFieldValue(client, parameters, options),
    },
    jiraSettings: {
      getApplicationProperty: (
        parameters?: GetApplicationProperty,
        options?: RequestOptions,
      ): PageRequest<ApplicationProperty[]> => jiraSettings.getApplicationProperty(client, parameters, options),
      getAdvancedSettings: (options?: RequestOptions): PageRequest<ApplicationProperty[]> =>
        jiraSettings.getAdvancedSettings(client, options),
      setApplicationProperty: (
        parameters: SetApplicationProperty,
        options?: RequestOptions,
      ): Promise<ApplicationProperty> => jiraSettings.setApplicationProperty(client, parameters, options),
      getConfiguration: (options?: RequestOptions): Promise<Configuration> =>
        jiraSettings.getConfiguration(client, options),
    },
    applicationRoles: {
      getAllApplicationRoles: (options?: RequestOptions): PageRequest<ApplicationRole[]> =>
        applicationRoles.getAllApplicationRoles(client, options),
      getApplicationRole: (parameters: GetApplicationRole, options?: RequestOptions): Promise<ApplicationRole> =>
        applicationRoles.getApplicationRole(client, parameters, options),
    },
    issueAttachments: {
      getAttachmentContent: (parameters: GetAttachmentContent, options?: RequestOptions): Promise<Buffer> =>
        issueAttachments.getAttachmentContent(client, parameters, options),
      getAttachmentMeta: (options?: RequestOptions): Promise<AttachmentSettings> =>
        issueAttachments.getAttachmentMeta(client, options),
      getAttachmentThumbnail: (parameters: GetAttachmentThumbnail, options?: RequestOptions): Promise<Buffer> =>
        issueAttachments.getAttachmentThumbnail(client, parameters, options),
      getAttachment: (parameters: GetAttachment, options?: RequestOptions): Promise<AttachmentMetadata> =>
        issueAttachments.getAttachment(client, parameters, options),
      removeAttachment: (parameters: RemoveAttachment, options?: RequestOptions): Promise<void> =>
        issueAttachments.removeAttachment(client, parameters, options),
      /** @experimental */
      getReadableAttachmentArchiveMetadata: (
        parameters: GetReadableAttachmentArchiveMetadata,
        options?: RequestOptions,
      ): PageRequest<AttachmentArchiveMetadataReadable, 'entries'> =>
        issueAttachments.getReadableAttachmentArchiveMetadata(client, parameters, options),
      /** @experimental */
      getRawAttachmentArchiveMetadata: (
        parameters: GetRawAttachmentArchiveMetadata,
        options?: RequestOptions,
      ): PageRequest<AttachmentArchiveImpl, 'entries'> =>
        issueAttachments.getRawAttachmentArchiveMetadata(client, parameters, options),
      addAttachment: (parameters: AddAttachment, options?: RequestOptions): Promise<Attachment[]> =>
        issueAttachments.addAttachment(client, parameters, options),
    },
    auditRecords: {
      /**
       * @deprecated Use the Workspace Events API instead. See
       *   https://developer.atlassian.com/cloud/admin/audit-log/rest/intro/.
       */
      getAuditRecords: (parameters?: GetAuditRecords, options?: RequestOptions): PageRequest<AuditRecords, 'records'> =>
        auditRecords.getAuditRecords(client, parameters, options),
    },
    avatars: {
      getAllSystemAvatars: (
        parameters: GetAllSystemAvatars,
        options?: RequestOptions,
      ): PageRequest<SystemAvatars, 'system'> => avatars.getAllSystemAvatars(client, parameters, options),
      getAvatars: (parameters: GetAvatars, options?: RequestOptions): Promise<Avatars> =>
        avatars.getAvatars(client, parameters, options),
      storeAvatar: (parameters: StoreAvatar, options?: RequestOptions): Promise<Avatar> =>
        avatars.storeAvatar(client, parameters, options),
      deleteAvatar: (parameters: DeleteAvatar, options?: RequestOptions): Promise<void> =>
        avatars.deleteAvatar(client, parameters, options),
      getAvatarImageByType: (parameters: GetAvatarImageByType, options?: RequestOptions): Promise<Blob> =>
        avatars.getAvatarImageByType(client, parameters, options),
      getAvatarImageByID: (parameters: GetAvatarImageByID, options?: RequestOptions): Promise<Blob> =>
        avatars.getAvatarImageByID(client, parameters, options),
      getAvatarImageByOwner: (parameters: GetAvatarImageByOwner, options?: RequestOptions): Promise<Blob> =>
        avatars.getAvatarImageByOwner(client, parameters, options),
    },
    issueBulkOperations: {
      submitBulkDelete: (parameters: SubmitBulkDelete, options?: RequestOptions): Promise<SubmittedBulkOperation> =>
        issueBulkOperations.submitBulkDelete(client, parameters, options),
      getBulkEditableFields: (
        parameters: GetBulkEditableFields,
        options?: RequestOptions,
      ): Promise<BulkEditGetFields> => issueBulkOperations.getBulkEditableFields(client, parameters, options),
      submitBulkEdit: (parameters: SubmitBulkEdit, options?: RequestOptions): Promise<SubmittedBulkOperation> =>
        issueBulkOperations.submitBulkEdit(client, parameters, options),
      submitBulkMove: (parameters: SubmitBulkMove, options?: RequestOptions): Promise<SubmittedBulkOperation> =>
        issueBulkOperations.submitBulkMove(client, parameters, options),
      getAvailableTransitions: (
        parameters: GetAvailableTransitions,
        options?: RequestOptions,
      ): PageRequest<BulkTransitionGetAvailableTransitions, 'availableTransitions'> =>
        issueBulkOperations.getAvailableTransitions(client, parameters, options),
      submitBulkTransition: (
        parameters: SubmitBulkTransition,
        options?: RequestOptions,
      ): Promise<SubmittedBulkOperation> => issueBulkOperations.submitBulkTransition(client, parameters, options),
      submitBulkUnwatch: (parameters: SubmitBulkUnwatch, options?: RequestOptions): Promise<SubmittedBulkOperation> =>
        issueBulkOperations.submitBulkUnwatch(client, parameters, options),
      submitBulkWatch: (parameters: SubmitBulkWatch, options?: RequestOptions): Promise<SubmittedBulkOperation> =>
        issueBulkOperations.submitBulkWatch(client, parameters, options),
      getBulkOperationProgress: (
        parameters: GetBulkOperationProgress,
        options?: RequestOptions,
      ): Promise<BulkOperationProgress> => issueBulkOperations.getBulkOperationProgress(client, parameters, options),
    },
    issues: {
      getBulkChangelogs: (
        parameters: GetBulkChangelogs,
        options?: RequestOptions,
      ): PageRequest<BulkChangelogResponse, 'issueChangeLogs'> => issues.getBulkChangelogs(client, parameters, options),
      /** @experimental */
      getIssueEvents: (options?: RequestOptions): PageRequest<IssueEvent[]> => issues.getIssueEvents(client, options),
      createIssue: (parameters: WriteFields<CreateIssue, F>, options?: RequestOptions): Promise<CreatedIssue> =>
        issues.createIssue(client, parameters as CreateIssue, options),
      /** @experimental */
      archiveIssuesByJql: (parameters: ArchiveIssuesByJql, options?: RequestOptions): Promise<string> =>
        issues.archiveIssuesByJql(client, parameters, options),
      /** @experimental */
      archiveIssues: (parameters: ArchiveIssues, options?: RequestOptions): Promise<IssueArchivalSyncResponse> =>
        issues.archiveIssues(client, parameters, options),
      createIssues: (parameters: WriteFields<CreateIssues, F>, options?: RequestOptions): Promise<CreatedIssues> =>
        issues.createIssues(client, parameters as CreateIssues, options),
      bulkFetchIssues: (
        parameters: BulkFetchIssues,
        options?: RequestOptions,
      ): Promise<WithIssues<BulkIssueResults, F>> =>
        issues.bulkFetchIssues(client, parameters, options) as Promise<WithIssues<BulkIssueResults, F>>,
      getCreateIssueMetaIssueTypes: (
        parameters: GetCreateIssueMetaIssueTypes,
        options?: RequestOptions,
      ): PageRequest<PageOfCreateMetaIssueTypes, 'issueTypes'> =>
        issues.getCreateIssueMetaIssueTypes(client, parameters, options),
      getCreateIssueMetaIssueTypeId: (
        parameters: GetCreateIssueMetaIssueTypeId,
        options?: RequestOptions,
      ): PageRequest<PageOfCreateMetaIssueTypeWithField, 'fields'> =>
        issues.getCreateIssueMetaIssueTypeId(client, parameters, options),
      /** @experimental */
      getIssueAdfLimitReport: (
        parameters?: GetIssueAdfLimitReport,
        options?: RequestOptions,
      ): Promise<IssueLimitReportResponse> => issues.getIssueAdfLimitReport(client, parameters, options),
      /** @experimental */
      getIssueLimitReport: (
        parameters?: GetIssueLimitReport,
        options?: RequestOptions,
      ): Promise<IssueLimitReportResponse> => issues.getIssueLimitReport(client, parameters, options),
      /** @experimental */
      unarchiveIssues: (parameters: UnarchiveIssues, options?: RequestOptions): Promise<IssueArchivalSyncResponse> =>
        issues.unarchiveIssues(client, parameters, options),
      getIssue: ((parameters: GetIssue, options?: RequestOptions): Promise<Issue> =>
        issues.getIssue(client, parameters, options)) as IssueMethod<GetIssue, WithFields<Issue, F>>,
      editIssue: (parameters: WriteFields<EditIssue, F>, options?: RequestOptions): Promise<void> =>
        issues.editIssue(client, parameters as EditIssue, options),
      deleteIssue: (parameters: DeleteIssue, options?: RequestOptions): Promise<void> =>
        issues.deleteIssue(client, parameters, options),
      assignIssue: (parameters: AssignIssue, options?: RequestOptions): Promise<void> =>
        issues.assignIssue(client, parameters, options),
      getChangeLogs: (parameters: GetChangeLogs, options?: RequestOptions): PageRequest<Page<Changelog>, 'values'> =>
        issues.getChangeLogs(client, parameters, options),
      getChangeLogsByIds: (
        parameters: GetChangeLogsByIds,
        options?: RequestOptions,
      ): PageRequest<PageOfChangelogs, 'histories'> => issues.getChangeLogsByIds(client, parameters, options),
      getEditIssueMeta: (parameters: GetEditIssueMeta, options?: RequestOptions): Promise<IssueUpdateMetadata> =>
        issues.getEditIssueMeta(client, parameters, options),
      notify: (parameters: Notify, options?: RequestOptions): Promise<void> =>
        issues.notify(client, parameters, options),
      getTransitions: (parameters: GetTransitions, options?: RequestOptions): PageRequest<Transitions, 'transitions'> =>
        issues.getTransitions(client, parameters, options),
      doTransition: (parameters: WriteFields<DoTransition, F>, options?: RequestOptions): Promise<void> =>
        issues.doTransition(client, parameters as DoTransition, options),
      /** @experimental */
      exportArchivedIssues: (
        parameters: ExportArchivedIssues,
        options?: RequestOptions,
      ): Promise<ExportArchivedIssuesTaskProgressResponse> => issues.exportArchivedIssues(client, parameters, options),
    },
    classificationLevels: {
      /** @experimental */
      getDataClassificationLevels: (
        parameters?: GetDataClassificationLevels,
        options?: RequestOptions,
      ): PageRequest<DataClassificationLevels, 'classifications'> =>
        classificationLevels.getDataClassificationLevels(client, parameters, options),
    },
    issueComments: {
      getCommentsByIds: (
        parameters: GetCommentsByIds,
        options?: RequestOptions,
      ): PageRequest<Page<Comment>, 'values'> => issueComments.getCommentsByIds(client, parameters, options),
      getComments: (parameters: GetComments, options?: RequestOptions): PageRequest<PageOfComments, 'comments'> =>
        issueComments.getComments(client, parameters, options),
      addComment: (parameters: AddComment, options?: RequestOptions): Promise<Comment> =>
        issueComments.addComment(client, parameters, options),
      getComment: (parameters: GetComment, options?: RequestOptions): Promise<Comment> =>
        issueComments.getComment(client, parameters, options),
      updateComment,
      deleteComment: (parameters: DeleteComment, options?: RequestOptions): Promise<void> =>
        issueComments.deleteComment(client, parameters, options),
    },
    issueCommentProperties: {
      getCommentPropertyKeys: (
        parameters: GetCommentPropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> =>
        issueCommentProperties.getCommentPropertyKeys(client, parameters, options),
      getCommentProperty: (parameters: GetCommentProperty, options?: RequestOptions): Promise<EntityProperty> =>
        issueCommentProperties.getCommentProperty(client, parameters, options),
      setCommentProperty: (parameters: SetCommentProperty, options?: RequestOptions): Promise<void> =>
        issueCommentProperties.setCommentProperty(client, parameters, options),
      deleteCommentProperty: (parameters: DeleteCommentProperty, options?: RequestOptions): Promise<void> =>
        issueCommentProperties.deleteCommentProperty(client, parameters, options),
    },
    projectComponents: {
      findComponentsForProjects: (
        parameters?: FindComponentsForProjects,
        options?: RequestOptions,
      ): PageRequest<Page<Component>, 'values'> =>
        projectComponents.findComponentsForProjects(client, parameters, options),
      createComponent: (parameters: CreateComponent, options?: RequestOptions): Promise<ProjectComponent> =>
        projectComponents.createComponent(client, parameters, options),
      getComponent: (parameters: GetComponent, options?: RequestOptions): Promise<ProjectComponent> =>
        projectComponents.getComponent(client, parameters, options),
      updateComponent: (parameters: UpdateComponent, options?: RequestOptions): Promise<ProjectComponent> =>
        projectComponents.updateComponent(client, parameters, options),
      deleteComponent: (parameters: DeleteComponent, options?: RequestOptions): Promise<void> =>
        projectComponents.deleteComponent(client, parameters, options),
      getComponentRelatedIssues: (
        parameters: GetComponentRelatedIssues,
        options?: RequestOptions,
      ): Promise<ComponentIssuesCount> => projectComponents.getComponentRelatedIssues(client, parameters, options),
      getProjectComponentsPaginated: (
        parameters: GetProjectComponentsPaginated,
        options?: RequestOptions,
      ): PageRequest<Page<ComponentWithIssueCount>, 'values'> =>
        projectComponents.getProjectComponentsPaginated(client, parameters, options),
      getProjectComponents: (
        parameters: GetProjectComponents,
        options?: RequestOptions,
      ): PageRequest<ProjectComponent[]> => projectComponents.getProjectComponents(client, parameters, options),
    },
    fieldSchemes: {
      /** @experimental */
      getFieldAssociationSchemes: (
        parameters?: GetFieldAssociationSchemes,
        options?: RequestOptions,
      ): PageRequest<Page<GetFieldAssociationSchemeResponse>, 'values'> =>
        fieldSchemes.getFieldAssociationSchemes(client, parameters, options),
      /** @experimental */
      createFieldAssociationScheme: (
        parameters: CreateFieldAssociationScheme,
        options?: RequestOptions,
      ): Promise<CreateFieldAssociationSchemeResponse> =>
        fieldSchemes.createFieldAssociationScheme(client, parameters, options),
      /** @experimental */
      updateFieldsAssociatedWithSchemes: (
        parameters: UpdateFieldsAssociatedWithSchemes,
        options?: RequestOptions,
      ): Promise<FieldSchemeToFieldsResponse | undefined> =>
        fieldSchemes.updateFieldsAssociatedWithSchemes(client, parameters, options),
      /** @experimental */
      removeFieldsAssociatedWithSchemes: (
        parameters: RemoveFieldsAssociatedWithSchemes,
        options?: RequestOptions,
      ): Promise<MinimalFieldSchemeToFieldsResponse | undefined> =>
        fieldSchemes.removeFieldsAssociatedWithSchemes(client, parameters, options),
      /** @experimental */
      updateFieldAssociationSchemeItemParameters: (
        parameters: UpdateFieldAssociationSchemeItemParameters,
        options?: RequestOptions,
      ): Promise<UpdateFieldSchemeParametersResponse | undefined> =>
        fieldSchemes.updateFieldAssociationSchemeItemParameters(client, parameters, options),
      /** @experimental */
      removeFieldAssociationSchemeItemParameters: (
        parameters: RemoveFieldAssociationSchemeItemParameters,
        options?: RequestOptions,
      ): Promise<RemoveFieldParametersResult | undefined> =>
        fieldSchemes.removeFieldAssociationSchemeItemParameters(client, parameters, options),
      /** @experimental */
      getProjectsWithFieldSchemes: (
        parameters: GetProjectsWithFieldSchemes,
        options?: RequestOptions,
      ): PageRequest<Page<GetProjectsWithFieldSchemesResponse>, 'values'> =>
        fieldSchemes.getProjectsWithFieldSchemes(client, parameters, options),
      /** @experimental */
      associateProjectsToFieldAssociationSchemes: (
        parameters: AssociateProjectsToFieldAssociationSchemes,
        options?: RequestOptions,
      ): Promise<FieldSchemeToProjectsResponse | undefined> =>
        fieldSchemes.associateProjectsToFieldAssociationSchemes(client, parameters, options),
      /** @experimental */
      getFieldAssociationScheme: (
        parameters: GetFieldAssociationScheme,
        options?: RequestOptions,
      ): Promise<GetFieldAssociationSchemeByIdResponse> =>
        fieldSchemes.getFieldAssociationScheme(client, parameters, options),
      /** @experimental */
      updateFieldAssociationScheme: (
        parameters: UpdateFieldAssociationScheme,
        options?: RequestOptions,
      ): Promise<UpdateFieldAssociationSchemeResponse> =>
        fieldSchemes.updateFieldAssociationScheme(client, parameters, options),
      /** @experimental */
      deleteFieldAssociationScheme: (
        parameters: DeleteFieldAssociationScheme,
        options?: RequestOptions,
      ): Promise<DeleteFieldAssociationSchemeResponse> =>
        fieldSchemes.deleteFieldAssociationScheme(client, parameters, options),
      /** @experimental */
      cloneFieldAssociationScheme: (
        parameters: CloneFieldAssociationScheme,
        options?: RequestOptions,
      ): Promise<CreateFieldAssociationSchemeResponse> =>
        fieldSchemes.cloneFieldAssociationScheme(client, parameters, options),
      /** @experimental */
      searchFieldAssociationSchemeFields: (
        parameters: SearchFieldAssociationSchemeFields,
        options?: RequestOptions,
      ): PageRequest<Page<FieldAssociationSchemeFieldSearchResult>, 'values'> =>
        fieldSchemes.searchFieldAssociationSchemeFields(client, parameters, options),
      /** @experimental */
      getFieldAssociationSchemeItemParameters: (
        parameters: GetFieldAssociationSchemeItemParameters,
        options?: RequestOptions,
      ): PageRequest<GetFieldAssociationParametersResponse, 'workTypeParameters'> =>
        fieldSchemes.getFieldAssociationSchemeItemParameters(client, parameters, options),
      /** @experimental */
      searchFieldAssociationSchemeProjects: (
        parameters: SearchFieldAssociationSchemeProjects,
        options?: RequestOptions,
      ): PageRequest<Page<FieldAssociationSchemeProjectSearchResult>, 'values'> =>
        fieldSchemes.searchFieldAssociationSchemeProjects(client, parameters, options),
    },
    timeTracking: {
      getSelectedTimeTrackingImplementation: (options?: RequestOptions): Promise<void> =>
        timeTracking.getSelectedTimeTrackingImplementation(client, options),
      selectTimeTrackingImplementation: (
        parameters: SelectTimeTrackingImplementation,
        options?: RequestOptions,
      ): Promise<void> => timeTracking.selectTimeTrackingImplementation(client, parameters, options),
      getAvailableTimeTrackingImplementations: (options?: RequestOptions): PageRequest<TimeTrackingProvider[]> =>
        timeTracking.getAvailableTimeTrackingImplementations(client, options),
      getSharedTimeTrackingConfiguration: (options?: RequestOptions): Promise<TimeTrackingConfiguration> =>
        timeTracking.getSharedTimeTrackingConfiguration(client, options),
      setSharedTimeTrackingConfiguration: (
        parameters: SetSharedTimeTrackingConfiguration,
        options?: RequestOptions,
      ): Promise<TimeTrackingConfiguration> =>
        timeTracking.setSharedTimeTrackingConfiguration(client, parameters, options),
    },
    issueCustomFieldOptions: {
      getCustomFieldOption: (parameters: GetCustomFieldOption, options?: RequestOptions): Promise<CustomFieldOption> =>
        issueCustomFieldOptions.getCustomFieldOption(client, parameters, options),
      getOptionsForContext: (
        parameters: GetOptionsForContext,
        options?: RequestOptions,
      ): PageRequest<Page<CustomFieldContextOption>, 'values'> =>
        issueCustomFieldOptions.getOptionsForContext(client, parameters, options),
      createCustomFieldOption: (
        parameters: CreateCustomFieldOption,
        options?: RequestOptions,
      ): Promise<CustomFieldCreatedContextOptionsList> =>
        issueCustomFieldOptions.createCustomFieldOption(client, parameters, options),
      updateCustomFieldOption: (
        parameters: UpdateCustomFieldOption,
        options?: RequestOptions,
      ): Promise<CustomFieldUpdatedContextOptionsList> =>
        issueCustomFieldOptions.updateCustomFieldOption(client, parameters, options),
      reorderCustomFieldOptions: (parameters: ReorderCustomFieldOptions, options?: RequestOptions): Promise<void> =>
        issueCustomFieldOptions.reorderCustomFieldOptions(client, parameters, options),
      deleteCustomFieldOption: (parameters: DeleteCustomFieldOption, options?: RequestOptions): Promise<void> =>
        issueCustomFieldOptions.deleteCustomFieldOption(client, parameters, options),
      replaceCustomFieldOption: (
        parameters: ReplaceCustomFieldOption,
        options?: RequestOptions,
      ): Promise<TaskProgressRemoveOptionFromIssuesResult> =>
        issueCustomFieldOptions.replaceCustomFieldOption(client, parameters, options),
    },
    dashboards: {
      getAllDashboards: (
        parameters?: GetAllDashboards,
        options?: RequestOptions,
      ): PageRequest<PageOfDashboards, 'dashboards'> => dashboards.getAllDashboards(client, parameters, options),
      /** @experimental */
      createDashboard: (parameters: CreateDashboard, options?: RequestOptions): Promise<Dashboard> =>
        dashboards.createDashboard(client, parameters, options),
      /** @experimental */
      bulkEditDashboards: (
        parameters: BulkEditDashboards,
        options?: RequestOptions,
      ): Promise<BulkEditShareableEntityResponse> => dashboards.bulkEditDashboards(client, parameters, options),
      /** @experimental */
      getAvailableDashboardGadgets: (
        options?: RequestOptions,
      ): PageRequest<AvailableDashboardGadgetsResponse, 'gadgets'> =>
        dashboards.getAvailableDashboardGadgets(client, options),
      getDashboardsPaginated: (
        parameters?: GetDashboardsPaginated,
        options?: RequestOptions,
      ): PageRequest<Page<Dashboard>, 'values'> => dashboards.getDashboardsPaginated(client, parameters, options),
      /** @experimental */
      getDashboardGadgets: (
        parameters: GetDashboardGadgets,
        options?: RequestOptions,
      ): PageRequest<DashboardGadgetResponse, 'gadgets'> => dashboards.getDashboardGadgets(client, parameters, options),
      /** @experimental */
      addGadget: (parameters: AddGadget, options?: RequestOptions): Promise<DashboardGadget> =>
        dashboards.addGadget(client, parameters, options),
      /** @experimental */
      updateGadget: (parameters: UpdateGadget, options?: RequestOptions): Promise<void> =>
        dashboards.updateGadget(client, parameters, options),
      /** @experimental */
      removeGadget: (parameters: RemoveGadget, options?: RequestOptions): Promise<void> =>
        dashboards.removeGadget(client, parameters, options),
      getDashboardItemPropertyKeys: (
        parameters: GetDashboardItemPropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> => dashboards.getDashboardItemPropertyKeys(client, parameters, options),
      getDashboardItemProperty: (
        parameters: GetDashboardItemProperty,
        options?: RequestOptions,
      ): Promise<EntityProperty> => dashboards.getDashboardItemProperty(client, parameters, options),
      setDashboardItemProperty: (parameters: SetDashboardItemProperty, options?: RequestOptions): Promise<void> =>
        dashboards.setDashboardItemProperty(client, parameters, options),
      deleteDashboardItemProperty: (parameters: DeleteDashboardItemProperty, options?: RequestOptions): Promise<void> =>
        dashboards.deleteDashboardItemProperty(client, parameters, options),
      getDashboard: (parameters: GetDashboard, options?: RequestOptions): Promise<Dashboard> =>
        dashboards.getDashboard(client, parameters, options),
      /** @experimental */
      updateDashboard: (parameters: UpdateDashboard, options?: RequestOptions): Promise<Dashboard> =>
        dashboards.updateDashboard(client, parameters, options),
      /** @experimental */
      deleteDashboard: (parameters: DeleteDashboard, options?: RequestOptions): Promise<void> =>
        dashboards.deleteDashboard(client, parameters, options),
      /** @experimental */
      copyDashboard: (parameters: CopyDashboard, options?: RequestOptions): Promise<Dashboard> =>
        dashboards.copyDashboard(client, parameters, options),
    },
    appDataPolicies: {
      getPolicy: (options?: RequestOptions): Promise<WorkspaceDataPolicy> => appDataPolicies.getPolicy(client, options),
      getPolicies: (
        parameters?: GetPolicies,
        options?: RequestOptions,
      ): PageRequest<ProjectDataPolicies, 'projectDataPolicies'> =>
        appDataPolicies.getPolicies(client, parameters, options),
    },
    jiraExpressions: {
      analyseExpression: (parameters: AnalyseExpression, options?: RequestOptions): Promise<JiraExpressionsAnalysis> =>
        jiraExpressions.analyseExpression(client, parameters, options),
      evaluateExpression: (
        parameters: EvaluateExpression,
        options?: RequestOptions,
      ): Promise<JExpEvaluateJiraExpressionResult> => jiraExpressions.evaluateExpression(client, parameters, options),
      /**
       * @deprecated Renamed to `evaluateExpression`, which calls the same endpoint. This alias is removed in the next
       *   major version.
       */
      evaluateJSISJiraExpression: (
        parameters: EvaluateExpression,
        options?: RequestOptions,
      ): Promise<JExpEvaluateJiraExpressionResult> => jiraExpressions.evaluateExpression(client, parameters, options),
    },
    issueFields: {
      getFields: (options?: RequestOptions): PageRequest<FieldDetails[]> => issueFields.getFields(client, options),
      createCustomField: (parameters: CreateCustomField, options?: RequestOptions): Promise<FieldDetails> =>
        issueFields.createCustomField(client, parameters, options),
      getFieldsPaginated: (
        parameters?: GetFieldsPaginated,
        options?: RequestOptions,
      ): PageRequest<Page<Field>, 'values'> => issueFields.getFieldsPaginated(client, parameters, options),
      getTrashedFieldsPaginated: (
        parameters?: GetTrashedFieldsPaginated,
        options?: RequestOptions,
      ): PageRequest<Page<Field>, 'values'> => issueFields.getTrashedFieldsPaginated(client, parameters, options),
      updateCustomField: (parameters: UpdateCustomField, options?: RequestOptions): Promise<void> =>
        issueFields.updateCustomField(client, parameters, options),
      /** @experimental */
      getFieldProjectAssociations: (
        parameters: GetFieldProjectAssociations,
        options?: RequestOptions,
      ): PageRequest<Page<FieldProjectAssociation>, 'values'> =>
        issueFields.getFieldProjectAssociations(client, parameters, options),
      deleteCustomField: (parameters: DeleteCustomField, options?: RequestOptions): Promise<TaskProgressObject> =>
        issueFields.deleteCustomField(client, parameters, options),
      restoreCustomField: (parameters: RestoreCustomField, options?: RequestOptions): Promise<void> =>
        issueFields.restoreCustomField(client, parameters, options),
      trashCustomField: (parameters: TrashCustomField, options?: RequestOptions): Promise<void> =>
        issueFields.trashCustomField(client, parameters, options),
      /** @experimental */
      getProjectFields: (
        parameters: GetProjectFields,
        options?: RequestOptions,
      ): PageRequest<Page<ProjectField>, 'values'> => issueFields.getProjectFields(client, parameters, options),
    },
    issueCustomFieldAssociations: {
      createAssociations: (parameters: CreateAssociations, options?: RequestOptions): Promise<void> =>
        issueCustomFieldAssociations.createAssociations(client, parameters, options),
      removeAssociations: (parameters: RemoveAssociations, options?: RequestOptions): Promise<void> =>
        issueCustomFieldAssociations.removeAssociations(client, parameters, options),
    },
    issueCustomFieldContexts: {
      getContextsForField: (
        parameters: GetContextsForField,
        options?: RequestOptions,
      ): PageRequest<Page<CustomFieldContext>, 'values'> =>
        issueCustomFieldContexts.getContextsForField(client, parameters, options),
      createCustomFieldContext: (
        parameters: CreateCustomFieldContext,
        options?: RequestOptions,
      ): Promise<CreateCustomFieldContextModel> =>
        issueCustomFieldContexts.createCustomFieldContext(client, parameters, options),
      /** @experimental */
      getContextDefaultValues: (
        parameters: GetContextDefaultValues,
        options?: RequestOptions,
      ): PageRequest<Page<ContextDefaultValues>, 'values'> =>
        issueCustomFieldContexts.getContextDefaultValues(client, parameters, options),
      /** @experimental */
      setContextDefaultValues: (parameters: SetContextDefaultValues, options?: RequestOptions): Promise<void> =>
        issueCustomFieldContexts.setContextDefaultValues(client, parameters, options),
      getIssueTypeMappingsForContexts: (
        parameters: GetIssueTypeMappingsForContexts,
        options?: RequestOptions,
      ): PageRequest<Page<IssueTypeToContextMapping>, 'values'> =>
        issueCustomFieldContexts.getIssueTypeMappingsForContexts(client, parameters, options),
      getCustomFieldContextsForProjectsAndIssueTypes: (
        parameters: GetCustomFieldContextsForProjectsAndIssueTypes,
        options?: RequestOptions,
      ): PageRequest<Page<ContextForProjectAndIssueType>, 'values'> =>
        issueCustomFieldContexts.getCustomFieldContextsForProjectsAndIssueTypes(client, parameters, options),
      getProjectContextMapping: (
        parameters: GetProjectContextMapping,
        options?: RequestOptions,
      ): PageRequest<Page<CustomFieldContextProjectMapping>, 'values'> =>
        issueCustomFieldContexts.getProjectContextMapping(client, parameters, options),
      updateCustomFieldContext: (parameters: UpdateCustomFieldContext, options?: RequestOptions): Promise<void> =>
        issueCustomFieldContexts.updateCustomFieldContext(client, parameters, options),
      deleteCustomFieldContext: (parameters: DeleteCustomFieldContext, options?: RequestOptions): Promise<void> =>
        issueCustomFieldContexts.deleteCustomFieldContext(client, parameters, options),
      addIssueTypesToContext: (parameters: AddIssueTypesToContext, options?: RequestOptions): Promise<void> =>
        issueCustomFieldContexts.addIssueTypesToContext(client, parameters, options),
      removeIssueTypesFromContext: (parameters: RemoveIssueTypesFromContext, options?: RequestOptions): Promise<void> =>
        issueCustomFieldContexts.removeIssueTypesFromContext(client, parameters, options),
      assignProjectsToCustomFieldContext: (
        parameters: AssignProjectsToCustomFieldContext,
        options?: RequestOptions,
      ): Promise<void> => issueCustomFieldContexts.assignProjectsToCustomFieldContext(client, parameters, options),
      removeCustomFieldContextFromProjects: (
        parameters: RemoveCustomFieldContextFromProjects,
        options?: RequestOptions,
      ): Promise<void> => issueCustomFieldContexts.removeCustomFieldContextFromProjects(client, parameters, options),
    },
    screens: {
      getScreensForField: (
        parameters: GetScreensForField,
        options?: RequestOptions,
      ): PageRequest<Page<ScreenWithTab>, 'values'> => screens.getScreensForField(client, parameters, options),
      getScreens: (parameters?: GetScreens, options?: RequestOptions): PageRequest<Page<Screen>, 'values'> =>
        screens.getScreens(client, parameters, options),
      /** @experimental */
      createScreen: (parameters: CreateScreen, options?: RequestOptions): Promise<Screen> =>
        screens.createScreen(client, parameters, options),
      addFieldToDefaultScreen: (parameters: AddFieldToDefaultScreen, options?: RequestOptions): Promise<void> =>
        screens.addFieldToDefaultScreen(client, parameters, options),
      /** @experimental */
      updateScreen: (parameters: UpdateScreen, options?: RequestOptions): Promise<Screen> =>
        screens.updateScreen(client, parameters, options),
      /** @experimental */
      deleteScreen: (parameters: DeleteScreen, options?: RequestOptions): Promise<void> =>
        screens.deleteScreen(client, parameters, options),
      getAvailableScreenFields: (
        parameters: GetAvailableScreenFields,
        options?: RequestOptions,
      ): PageRequest<ScreenableField[]> => screens.getAvailableScreenFields(client, parameters, options),
    },
    issueCustomFieldOptionsApps: {
      getAllIssueFieldOptions: (
        parameters: GetAllIssueFieldOptions,
        options?: RequestOptions,
      ): PageRequest<Page<IssueFieldOption>, 'values'> =>
        issueCustomFieldOptionsApps.getAllIssueFieldOptions(client, parameters, options),
      createIssueFieldOption: (
        parameters: CreateIssueFieldOption,
        options?: RequestOptions,
      ): Promise<IssueFieldOption> => issueCustomFieldOptionsApps.createIssueFieldOption(client, parameters, options),
      getSelectableIssueFieldOptions: (
        parameters: GetSelectableIssueFieldOptions,
        options?: RequestOptions,
      ): PageRequest<Page<IssueFieldOption>, 'values'> =>
        issueCustomFieldOptionsApps.getSelectableIssueFieldOptions(client, parameters, options),
      getVisibleIssueFieldOptions: (
        parameters: GetVisibleIssueFieldOptions,
        options?: RequestOptions,
      ): PageRequest<Page<IssueFieldOption>, 'values'> =>
        issueCustomFieldOptionsApps.getVisibleIssueFieldOptions(client, parameters, options),
      getIssueFieldOption: (parameters: GetIssueFieldOption, options?: RequestOptions): Promise<IssueFieldOption> =>
        issueCustomFieldOptionsApps.getIssueFieldOption(client, parameters, options),
      updateIssueFieldOption: (
        parameters: UpdateIssueFieldOption,
        options?: RequestOptions,
      ): Promise<IssueFieldOption> => issueCustomFieldOptionsApps.updateIssueFieldOption(client, parameters, options),
      deleteIssueFieldOption: (parameters: DeleteIssueFieldOption, options?: RequestOptions): Promise<void> =>
        issueCustomFieldOptionsApps.deleteIssueFieldOption(client, parameters, options),
      replaceIssueFieldOption: (
        parameters: ReplaceIssueFieldOption,
        options?: RequestOptions,
      ): Promise<TaskProgressRemoveOptionFromIssuesResult> =>
        issueCustomFieldOptionsApps.replaceIssueFieldOption(client, parameters, options),
    },
    filters: {
      createFilter: (parameters: CreateFilter, options?: RequestOptions): Promise<Filter> =>
        filters.createFilter(client, parameters, options),
      getFavouriteFilters: (parameters?: GetFavouriteFilters, options?: RequestOptions): PageRequest<Filter[]> =>
        filters.getFavouriteFilters(client, parameters, options),
      getMyFilters: (parameters?: GetMyFilters, options?: RequestOptions): PageRequest<Filter[]> =>
        filters.getMyFilters(client, parameters, options),
      getFiltersPaginated: (
        parameters?: GetFiltersPaginated,
        options?: RequestOptions,
      ): PageRequest<Page<FilterDetails>, 'values'> => filters.getFiltersPaginated(client, parameters, options),
      getFilter: (parameters: GetFilter, options?: RequestOptions): Promise<Filter> =>
        filters.getFilter(client, parameters, options),
      updateFilter: (parameters: UpdateFilter, options?: RequestOptions): Promise<Filter> =>
        filters.updateFilter(client, parameters, options),
      deleteFilter: (parameters: DeleteFilter, options?: RequestOptions): Promise<void> =>
        filters.deleteFilter(client, parameters, options),
      getColumns: (parameters: GetColumns, options?: RequestOptions): PageRequest<ColumnItem[]> =>
        filters.getColumns(client, parameters, options),
      setColumns: (parameters: SetColumns, options?: RequestOptions): Promise<void> =>
        filters.setColumns(client, parameters, options),
      resetColumns: (parameters: ResetColumns, options?: RequestOptions): Promise<void> =>
        filters.resetColumns(client, parameters, options),
      setFavouriteForFilter: (parameters: SetFavouriteForFilter, options?: RequestOptions): Promise<Filter> =>
        filters.setFavouriteForFilter(client, parameters, options),
      deleteFavouriteForFilter: (parameters: DeleteFavouriteForFilter, options?: RequestOptions): Promise<Filter> =>
        filters.deleteFavouriteForFilter(client, parameters, options),
      /** @experimental */
      changeFilterOwner: (parameters: ChangeFilterOwner, options?: RequestOptions): Promise<void> =>
        filters.changeFilterOwner(client, parameters, options),
    },
    filterSharing: {
      getDefaultShareScope: (options?: RequestOptions): Promise<DefaultShareScope> =>
        filterSharing.getDefaultShareScope(client, options),
      setDefaultShareScope: (parameters: SetDefaultShareScope, options?: RequestOptions): Promise<DefaultShareScope> =>
        filterSharing.setDefaultShareScope(client, parameters, options),
      getSharePermissions: (
        parameters: GetSharePermissions,
        options?: RequestOptions,
      ): PageRequest<SharePermission[]> => filterSharing.getSharePermissions(client, parameters, options),
      addSharePermission: (parameters: AddSharePermission, options?: RequestOptions): Promise<SharePermission[]> =>
        filterSharing.addSharePermission(client, parameters, options),
      getSharePermission: (parameters: GetSharePermission, options?: RequestOptions): Promise<SharePermission> =>
        filterSharing.getSharePermission(client, parameters, options),
      deleteSharePermission: (parameters: DeleteSharePermission, options?: RequestOptions): Promise<void> =>
        filterSharing.deleteSharePermission(client, parameters, options),
    },
    issuePanels: {
      bulkPinUnpinProjectsAsync: (
        parameters: BulkPinUnpinProjectsAsync,
        options?: RequestOptions,
      ): Promise<ForgePanelProjectPinAsyncResponse> =>
        issuePanels.bulkPinUnpinProjectsAsync(client, parameters, options),
      getBulkPinStatus: (
        parameters: GetBulkPinStatus,
        options?: RequestOptions,
      ): PageRequest<ForgePanelProjectPinStatusResponse, 'statuses'> =>
        issuePanels.getBulkPinStatus(client, parameters, options),
    },
    groups: {
      createGroup: (parameters: CreateGroup, options?: RequestOptions): Promise<Group> =>
        groups.createGroup(client, parameters, options),
      removeGroup: (parameters: RemoveGroup, options?: RequestOptions): Promise<void> =>
        groups.removeGroup(client, parameters, options),
      /** @experimental */
      bulkGetGroups: (
        parameters?: BulkGetGroups,
        options?: RequestOptions,
      ): PageRequest<Page<GroupDetails>, 'values'> => groups.bulkGetGroups(client, parameters, options),
      getUsersFromGroup: (
        parameters?: GetUsersFromGroup,
        options?: RequestOptions,
      ): PageRequest<Page<UserDetails>, 'values'> => groups.getUsersFromGroup(client, parameters, options),
      addUserToGroup: (parameters: AddUserToGroup, options?: RequestOptions): Promise<Group> =>
        groups.addUserToGroup(client, parameters, options),
      removeUserFromGroup: (parameters: RemoveUserFromGroup, options?: RequestOptions): Promise<void> =>
        groups.removeUserFromGroup(client, parameters, options),
      findGroups: (parameters?: FindGroups, options?: RequestOptions): PageRequest<FoundGroups, 'groups'> =>
        groups.findGroups(client, parameters, options),
    },
    groupAndUserPicker: {
      findUsers: (parameters: FindUsersAndGroups, options?: RequestOptions) =>
        groupAndUserPicker.findPickerUsers(client, parameters, options),
      findGroups: (parameters: FindUsersAndGroups, options?: RequestOptions) =>
        groupAndUserPicker.findPickerGroups(client, parameters, options),
      findUsersAndGroups: (parameters: FindUsersAndGroups, options?: RequestOptions): Promise<FoundUsersAndGroups> =>
        groupAndUserPicker.findUsersAndGroups(client, parameters, options),
    },
    licenseMetrics: {
      /** @experimental */
      getLicense: (options?: RequestOptions): Promise<License> => licenseMetrics.getLicense(client, options),
      /** @experimental */
      getApproximateLicenseCount: (options?: RequestOptions): Promise<LicenseMetric> =>
        licenseMetrics.getApproximateLicenseCount(client, options),
      /** @experimental */
      getApproximateApplicationLicenseCount: (
        parameters: GetApproximateApplicationLicenseCount,
        options?: RequestOptions,
      ): Promise<LicenseMetric> => licenseMetrics.getApproximateApplicationLicenseCount(client, parameters, options),
    },
    jql: {
      ...query,
      /** @experimental */
      getAuditEntries: (parameters?: GetAuditEntries, options?: RequestOptions): PageRequest<AuditPage, 'entries'> =>
        jql.getAuditEntries(client, parameters, options),
      getAutoComplete: (options?: RequestOptions): Promise<JQLReferenceData> => jql.getAutoComplete(client, options),
      getAutoCompletePost: (parameters: GetAutoCompletePost, options?: RequestOptions): Promise<JQLReferenceData> =>
        jql.getAutoCompletePost(client, parameters, options),
      getFieldAutoCompleteForQueryString: (
        parameters?: GetFieldAutoCompleteForQueryString,
        options?: RequestOptions,
      ): PageRequest<AutoCompleteSuggestions, 'results'> =>
        jql.getFieldAutoCompleteForQueryString(client, parameters, options),
      parseJqlQueries: (parameters: ParseJqlQueries, options?: RequestOptions): Promise<ParsedJqlQueries> =>
        jql.parseJqlQueries(client, parameters, options),
      migrateQueries: (parameters: MigrateQueries, options?: RequestOptions): Promise<ConvertedJQLQueries> =>
        jql.migrateQueries(client, parameters, options),
      /** @experimental */
      sanitiseJqlQueries: (parameters: SanitiseJqlQueries, options?: RequestOptions): Promise<SanitizedJqlQueries> =>
        jql.sanitiseJqlQueries(client, parameters, options),
    },
    issueSearch: {
      getIssuePickerResource: (
        parameters?: GetIssuePickerResource,
        options?: RequestOptions,
      ): PageRequest<IssuePickerSuggestions, 'sections'> =>
        issueSearch.getIssuePickerResource(client, parameters, options),
      matchIssues: (parameters: MatchIssues, options?: RequestOptions): Promise<IssueMatches> =>
        issueSearch.matchIssues(client, parameters, options),
      countIssues: (parameters: CountIssues, options?: RequestOptions): Promise<JQLCountResults> =>
        issueSearch.countIssues(client, parameters, options),
      searchIssues: ((
        parameters?: SearchIssues,
        options?: RequestOptions,
      ): PageRequest<SearchAndReconcileResults, 'issues'> =>
        issueSearch.searchIssues(client, parameters, options)) as IssuePageMethod<
        SearchIssues,
        WithIssues<SearchAndReconcileResults, F>,
        true,
        SearchIssues & SearchIssuesPost
      >,
      /**
       * @deprecated Renamed to `searchIssues`, which calls the same endpoint. This alias is removed in the next major
       *   version.
       */
      searchAndReconsileIssuesUsingJql: ((
        parameters?: SearchIssues,
        options?: RequestOptions,
      ): PageRequest<SearchAndReconcileResults, 'issues'> =>
        issueSearch.searchIssues(client, parameters, options)) as IssuePageMethod<
        SearchIssues,
        WithIssues<SearchAndReconcileResults, F>,
        true,
        SearchIssues & SearchIssuesPost
      >,
      searchIssuesPost: ((
        parameters: SearchIssuesPost,
        options?: RequestOptions,
      ): PageRequest<SearchAndReconcileResults, 'issues'> =>
        issueSearch.searchIssuesPost(client, parameters, options)) as IssuePageMethod<
        SearchIssuesPost,
        WithIssues<SearchAndReconcileResults, F>,
        false,
        SearchIssues & SearchIssuesPost
      >,
      /**
       * @deprecated Renamed to `searchIssuesPost`, which calls the same endpoint. This alias is removed in the next
       *   major version.
       */
      searchAndReconsileIssuesUsingJqlPost: ((
        parameters: SearchIssuesPost,
        options?: RequestOptions,
      ): PageRequest<SearchAndReconcileResults, 'issues'> =>
        issueSearch.searchIssuesPost(client, parameters, options)) as IssuePageMethod<
        SearchIssuesPost,
        WithIssues<SearchAndReconcileResults, F>,
        false,
        SearchIssues & SearchIssuesPost
      >,
    },
    issueProperties: {
      bulkSetIssuesPropertiesList: (parameters: BulkSetIssuesPropertiesList, options?: RequestOptions): Promise<void> =>
        issueProperties.bulkSetIssuesPropertiesList(client, parameters, options),
      bulkSetIssuePropertiesByIssue: (
        parameters: BulkSetIssuePropertiesByIssue,
        options?: RequestOptions,
      ): Promise<void> => issueProperties.bulkSetIssuePropertiesByIssue(client, parameters, options),
      bulkSetIssueProperty: (parameters: BulkSetIssueProperty, options?: RequestOptions): Promise<void> =>
        issueProperties.bulkSetIssueProperty(client, parameters, options),
      bulkDeleteIssueProperty: (parameters: BulkDeleteIssueProperty, options?: RequestOptions): Promise<void> =>
        issueProperties.bulkDeleteIssueProperty(client, parameters, options),
      getIssuePropertyKeys: (
        parameters: GetIssuePropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> => issueProperties.getIssuePropertyKeys(client, parameters, options),
      getIssueProperty: (parameters: GetIssueProperty, options?: RequestOptions): Promise<EntityProperty> =>
        issueProperties.getIssueProperty(client, parameters, options),
      setIssueProperty: (parameters: SetIssueProperty, options?: RequestOptions): Promise<void> =>
        issueProperties.setIssueProperty(client, parameters, options),
      deleteIssueProperty: (parameters: DeleteIssueProperty, options?: RequestOptions): Promise<void> =>
        issueProperties.deleteIssueProperty(client, parameters, options),
    },
    issueWatchers: {
      getIsWatchingIssueBulk: (
        parameters: GetIsWatchingIssueBulk,
        options?: RequestOptions,
      ): Promise<BulkIssueIsWatching> => issueWatchers.getIsWatchingIssueBulk(client, parameters, options),
      getIssueWatchers: (parameters: GetIssueWatchers, options?: RequestOptions): PageRequest<Watchers, 'watchers'> =>
        issueWatchers.getIssueWatchers(client, parameters, options),
      addWatcher: (parameters: AddWatcher, options?: RequestOptions): Promise<void> =>
        issueWatchers.addWatcher(client, parameters, options),
      removeWatcher: (parameters: RemoveWatcher, options?: RequestOptions): Promise<void> =>
        issueWatchers.removeWatcher(client, parameters, options),
    },
    issueRemoteLinks: {
      getRemoteIssueLinks: (
        parameters: GetRemoteIssueLinks,
        options?: RequestOptions,
      ): Promise<GetRemoteIssueLinksModel> => issueRemoteLinks.getRemoteIssueLinks(client, parameters, options),
      createOrUpdateRemoteIssueLink: (
        parameters: CreateOrUpdateRemoteIssueLink,
        options?: RequestOptions,
      ): Promise<RemoteIssueLinkIdentifies> =>
        issueRemoteLinks.createOrUpdateRemoteIssueLink(client, parameters, options),
      deleteRemoteIssueLinkByGlobalId: (
        parameters: DeleteRemoteIssueLinkByGlobalId,
        options?: RequestOptions,
      ): Promise<void> => issueRemoteLinks.deleteRemoteIssueLinkByGlobalId(client, parameters, options),
      getRemoteIssueLinkById: (
        parameters: GetRemoteIssueLinkById,
        options?: RequestOptions,
      ): Promise<RemoteIssueLink> => issueRemoteLinks.getRemoteIssueLinkById(client, parameters, options),
      updateRemoteIssueLink: (parameters: UpdateRemoteIssueLink, options?: RequestOptions): Promise<void> =>
        issueRemoteLinks.updateRemoteIssueLink(client, parameters, options),
      deleteRemoteIssueLinkById: (parameters: DeleteRemoteIssueLinkById, options?: RequestOptions): Promise<void> =>
        issueRemoteLinks.deleteRemoteIssueLinkById(client, parameters, options),
    },
    issueVotes: {
      getVotes: (parameters: GetVotes, options?: RequestOptions): PageRequest<Votes, 'voters'> =>
        issueVotes.getVotes(client, parameters, options),
      addVote: (parameters: AddVote, options?: RequestOptions): Promise<void> =>
        issueVotes.addVote(client, parameters, options),
      removeVote: (parameters: RemoveVote, options?: RequestOptions): Promise<void> =>
        issueVotes.removeVote(client, parameters, options),
    },
    issueWorklogs: {
      getIssueWorklog: (
        parameters: GetIssueWorklog,
        options?: RequestOptions,
      ): PageRequest<PageOfWorklogs, 'worklogs'> => issueWorklogs.getIssueWorklog(client, parameters, options),
      addWorklog: (parameters: AddWorklog, options?: RequestOptions): Promise<Worklog> =>
        issueWorklogs.addWorklog(client, parameters, options),
      /** @experimental */
      bulkDeleteWorklogs: (parameters: BulkDeleteWorklogs, options?: RequestOptions): Promise<void> =>
        issueWorklogs.bulkDeleteWorklogs(client, parameters, options),
      /** @experimental */
      bulkMoveWorklogs: (parameters: BulkMoveWorklogs, options?: RequestOptions): Promise<void> =>
        issueWorklogs.bulkMoveWorklogs(client, parameters, options),
      getWorklog: (parameters: GetWorklog, options?: RequestOptions): Promise<Worklog> =>
        issueWorklogs.getWorklog(client, parameters, options),
      updateWorklog: (parameters: UpdateWorklog, options?: RequestOptions): Promise<Worklog> =>
        issueWorklogs.updateWorklog(client, parameters, options),
      deleteWorklog: (parameters: DeleteWorklog, options?: RequestOptions): Promise<void> =>
        issueWorklogs.deleteWorklog(client, parameters, options),
      getIdsOfWorklogsDeletedSince: (
        parameters?: GetIdsOfWorklogsDeletedSince,
        options?: RequestOptions,
      ): PageRequest<ChangedWorklogs, 'values'> =>
        issueWorklogs.getIdsOfWorklogsDeletedSince(client, parameters, options),
      getWorklogsForIds: (parameters: GetWorklogsForIds, options?: RequestOptions): PageRequest<Worklog[]> =>
        issueWorklogs.getWorklogsForIds(client, parameters, options),
      getIdsOfWorklogsModifiedSince: (
        parameters?: GetIdsOfWorklogsModifiedSince,
        options?: RequestOptions,
      ): PageRequest<ChangedWorklogs, 'values'> =>
        issueWorklogs.getIdsOfWorklogsModifiedSince(client, parameters, options),
    },
    issueWorklogProperties: {
      getWorklogPropertyKeys: (
        parameters: GetWorklogPropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> =>
        issueWorklogProperties.getWorklogPropertyKeys(client, parameters, options),
      getWorklogProperty: (parameters: GetWorklogProperty, options?: RequestOptions): Promise<EntityProperty> =>
        issueWorklogProperties.getWorklogProperty(client, parameters, options),
      setWorklogProperty: (parameters: SetWorklogProperty, options?: RequestOptions): Promise<void> =>
        issueWorklogProperties.setWorklogProperty(client, parameters, options),
      deleteWorklogProperty: (parameters: DeleteWorklogProperty, options?: RequestOptions): Promise<void> =>
        issueWorklogProperties.deleteWorklogProperty(client, parameters, options),
    },
    issueLinks: {
      linkIssues: (parameters: LinkIssues, options?: RequestOptions): Promise<void> =>
        issueLinks.linkIssues(client, parameters, options),
      getIssueLink: (parameters: GetIssueLink, options?: RequestOptions): Promise<IssueLink> =>
        issueLinks.getIssueLink(client, parameters, options),
      deleteIssueLink: (parameters: DeleteIssueLink, options?: RequestOptions): Promise<void> =>
        issueLinks.deleteIssueLink(client, parameters, options),
    },
    issueLinkTypes: {
      getIssueLinkTypes: (options?: RequestOptions): PageRequest<IssueLinkTypes, 'issueLinkTypes'> =>
        issueLinkTypes.getIssueLinkTypes(client, options),
      createIssueLinkType: (parameters: CreateIssueLinkType, options?: RequestOptions): Promise<IssueLinkType> =>
        issueLinkTypes.createIssueLinkType(client, parameters, options),
      getIssueLinkType: (parameters: GetIssueLinkType, options?: RequestOptions): Promise<IssueLinkType> =>
        issueLinkTypes.getIssueLinkType(client, parameters, options),
      updateIssueLinkType: (parameters: UpdateIssueLinkType, options?: RequestOptions): Promise<IssueLinkType> =>
        issueLinkTypes.updateIssueLinkType(client, parameters, options),
      deleteIssueLinkType: (parameters: DeleteIssueLinkType, options?: RequestOptions): Promise<void> =>
        issueLinkTypes.deleteIssueLinkType(client, parameters, options),
    },
    issueSecuritySchemes: {
      getIssueSecuritySchemes: (options?: RequestOptions): PageRequest<SecuritySchemes, 'issueSecuritySchemes'> =>
        issueSecuritySchemes.getIssueSecuritySchemes(client, options),
      /** @experimental */
      createIssueSecurityScheme: (
        parameters: CreateIssueSecurityScheme,
        options?: RequestOptions,
      ): Promise<SecuritySchemeId> => issueSecuritySchemes.createIssueSecurityScheme(client, parameters, options),
      /** @experimental */
      getSecurityLevels: (
        parameters?: GetSecurityLevels,
        options?: RequestOptions,
      ): PageRequest<Page<SecurityLevel>, 'values'> =>
        issueSecuritySchemes.getSecurityLevels(client, parameters, options),
      /** @experimental */
      setDefaultSecurityLevels: (parameters: SetDefaultSecurityLevels, options?: RequestOptions): Promise<void> =>
        issueSecuritySchemes.setDefaultSecurityLevels(client, parameters, options),
      /** @experimental */
      getSecurityLevelMembers: (
        parameters?: GetSecurityLevelMembers,
        options?: RequestOptions,
      ): PageRequest<Page<SecurityLevelMember>, 'values'> =>
        issueSecuritySchemes.getSecurityLevelMembers(client, parameters, options),
      /** @experimental */
      searchProjectsUsingSecuritySchemes: (
        parameters?: SearchProjectsUsingSecuritySchemes,
        options?: RequestOptions,
      ): PageRequest<Page<IssueSecuritySchemeToProjectMapping>, 'values'> =>
        issueSecuritySchemes.searchProjectsUsingSecuritySchemes(client, parameters, options),
      /** @experimental */
      assignSecuritySchemeToProject: (
        parameters: AssignSecuritySchemeToProject,
        options?: RequestOptions,
      ): Promise<TaskProgressObject> => issueSecuritySchemes.assignSecuritySchemeToProject(client, parameters, options),
      /** @experimental */
      searchSecuritySchemes: (
        parameters?: SearchSecuritySchemes,
        options?: RequestOptions,
      ): PageRequest<Page<SecuritySchemeWithProjects>, 'values'> =>
        issueSecuritySchemes.searchSecuritySchemes(client, parameters, options),
      getIssueSecurityScheme: (parameters: GetIssueSecurityScheme, options?: RequestOptions): Promise<SecurityScheme> =>
        issueSecuritySchemes.getIssueSecurityScheme(client, parameters, options),
      /** @experimental */
      updateIssueSecurityScheme: (parameters: UpdateIssueSecurityScheme, options?: RequestOptions): Promise<void> =>
        issueSecuritySchemes.updateIssueSecurityScheme(client, parameters, options),
      /** @experimental */
      deleteIssueSecurityScheme: (parameters: DeleteIssueSecurityScheme, options?: RequestOptions): Promise<void> =>
        issueSecuritySchemes.deleteIssueSecurityScheme(client, parameters, options),
      /** @experimental */
      addSecurityLevel: (parameters: AddSecurityLevel, options?: RequestOptions): Promise<void> =>
        issueSecuritySchemes.addSecurityLevel(client, parameters, options),
      /** @experimental */
      updateSecurityLevel: (parameters: UpdateSecurityLevel, options?: RequestOptions): Promise<void> =>
        issueSecuritySchemes.updateSecurityLevel(client, parameters, options),
      /** @experimental */
      removeSecurityLevel: (parameters: RemoveSecurityLevel, options?: RequestOptions): Promise<TaskProgressObject> =>
        issueSecuritySchemes.removeSecurityLevel(client, parameters, options),
      /** @experimental */
      addSecurityLevelMembers: (parameters: AddSecurityLevelMembers, options?: RequestOptions): Promise<void> =>
        issueSecuritySchemes.addSecurityLevelMembers(client, parameters, options),
      /** @experimental */
      removeMemberFromSecurityLevel: (
        parameters: RemoveMemberFromSecurityLevel,
        options?: RequestOptions,
      ): Promise<void> => issueSecuritySchemes.removeMemberFromSecurityLevel(client, parameters, options),
    },
    issueSecurityLevel: {
      getIssueSecurityLevelMembers: (
        parameters: GetIssueSecurityLevelMembers,
        options?: RequestOptions,
      ): PageRequest<Page<IssueSecurityLevelMember>, 'values'> =>
        issueSecurityLevel.getIssueSecurityLevelMembers(client, parameters, options),
      getIssueSecurityLevel: (parameters: GetIssueSecurityLevel, options?: RequestOptions): Promise<SecurityLevel> =>
        issueSecurityLevel.getIssueSecurityLevel(client, parameters, options),
    },
    issueTypes: {
      getIssueAllTypes: (options?: RequestOptions): PageRequest<IssueTypeDetails[]> =>
        issueTypes.getIssueAllTypes(client, options),
      createIssueType: (parameters: CreateIssueType, options?: RequestOptions): Promise<IssueTypeDetails> =>
        issueTypes.createIssueType(client, parameters, options),
      getIssueTypesForProject: (
        parameters: GetIssueTypesForProject,
        options?: RequestOptions,
      ): PageRequest<IssueTypeDetails[]> => issueTypes.getIssueTypesForProject(client, parameters, options),
      getIssueType: (parameters: GetIssueType, options?: RequestOptions): Promise<IssueTypeDetails> =>
        issueTypes.getIssueType(client, parameters, options),
      updateIssueType: (parameters: UpdateIssueType, options?: RequestOptions): Promise<IssueTypeDetails> =>
        issueTypes.updateIssueType(client, parameters, options),
      deleteIssueType: (parameters: DeleteIssueType, options?: RequestOptions): Promise<void> =>
        issueTypes.deleteIssueType(client, parameters, options),
      getAlternativeIssueTypes: (
        parameters: GetAlternativeIssueTypes,
        options?: RequestOptions,
      ): PageRequest<IssueTypeDetails[]> => issueTypes.getAlternativeIssueTypes(client, parameters, options),
      createIssueTypeAvatar: (parameters: CreateIssueTypeAvatar, options?: RequestOptions): Promise<Avatar> =>
        issueTypes.createIssueTypeAvatar(client, parameters, options),
    },
    issueTypeProperties: {
      getIssueTypePropertyKeys: (
        parameters: GetIssueTypePropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> => issueTypeProperties.getIssueTypePropertyKeys(client, parameters, options),
      getIssueTypeProperty: (parameters: GetIssueTypeProperty, options?: RequestOptions): Promise<EntityProperty> =>
        issueTypeProperties.getIssueTypeProperty(client, parameters, options),
      setIssueTypeProperty: (parameters: SetIssueTypeProperty, options?: RequestOptions): Promise<void> =>
        issueTypeProperties.setIssueTypeProperty(client, parameters, options),
      deleteIssueTypeProperty: (parameters: DeleteIssueTypeProperty, options?: RequestOptions): Promise<void> =>
        issueTypeProperties.deleteIssueTypeProperty(client, parameters, options),
    },
    issueTypeSchemes: {
      getAllIssueTypeSchemes: (
        parameters?: GetAllIssueTypeSchemes,
        options?: RequestOptions,
      ): PageRequest<Page<IssueTypeScheme>, 'values'> =>
        issueTypeSchemes.getAllIssueTypeSchemes(client, parameters, options),
      createIssueTypeScheme: (
        parameters: CreateIssueTypeScheme,
        options?: RequestOptions,
      ): Promise<IssueTypeSchemeID> => issueTypeSchemes.createIssueTypeScheme(client, parameters, options),
      getIssueTypeSchemesMapping: (
        parameters?: GetIssueTypeSchemesMapping,
        options?: RequestOptions,
      ): PageRequest<Page<IssueTypeSchemeMapping>, 'values'> =>
        issueTypeSchemes.getIssueTypeSchemesMapping(client, parameters, options),
      getIssueTypeSchemeForProjects: (
        parameters: GetIssueTypeSchemeForProjects,
        options?: RequestOptions,
      ): PageRequest<Page<IssueTypeSchemeProjects>, 'values'> =>
        issueTypeSchemes.getIssueTypeSchemeForProjects(client, parameters, options),
      assignIssueTypeSchemeToProject: (
        parameters: AssignIssueTypeSchemeToProject,
        options?: RequestOptions,
      ): Promise<void> => issueTypeSchemes.assignIssueTypeSchemeToProject(client, parameters, options),
      updateIssueTypeScheme: (parameters: UpdateIssueTypeScheme, options?: RequestOptions): Promise<void> =>
        issueTypeSchemes.updateIssueTypeScheme(client, parameters, options),
      deleteIssueTypeScheme: (parameters: DeleteIssueTypeScheme, options?: RequestOptions): Promise<void> =>
        issueTypeSchemes.deleteIssueTypeScheme(client, parameters, options),
      addIssueTypesToIssueTypeScheme: (
        parameters: AddIssueTypesToIssueTypeScheme,
        options?: RequestOptions,
      ): Promise<void> => issueTypeSchemes.addIssueTypesToIssueTypeScheme(client, parameters, options),
      reorderIssueTypesInIssueTypeScheme: (
        parameters: ReorderIssueTypesInIssueTypeScheme,
        options?: RequestOptions,
      ): Promise<void> => issueTypeSchemes.reorderIssueTypesInIssueTypeScheme(client, parameters, options),
      removeIssueTypeFromIssueTypeScheme: (
        parameters: RemoveIssueTypeFromIssueTypeScheme,
        options?: RequestOptions,
      ): Promise<void> => issueTypeSchemes.removeIssueTypeFromIssueTypeScheme(client, parameters, options),
    },
    issueTypeScreenSchemes: {
      getIssueTypeScreenSchemes: (
        parameters?: GetIssueTypeScreenSchemes,
        options?: RequestOptions,
      ): PageRequest<Page<IssueTypeScreenScheme>, 'values'> =>
        issueTypeScreenSchemes.getIssueTypeScreenSchemes(client, parameters, options),
      createIssueTypeScreenScheme: (
        parameters: CreateIssueTypeScreenScheme,
        options?: RequestOptions,
      ): Promise<IssueTypeScreenSchemeId> =>
        issueTypeScreenSchemes.createIssueTypeScreenScheme(client, parameters, options),
      getIssueTypeScreenSchemeMappings: (
        parameters?: GetIssueTypeScreenSchemeMappings,
        options?: RequestOptions,
      ): PageRequest<Page<IssueTypeScreenSchemeItem>, 'values'> =>
        issueTypeScreenSchemes.getIssueTypeScreenSchemeMappings(client, parameters, options),
      getIssueTypeScreenSchemeProjectAssociations: (
        parameters: GetIssueTypeScreenSchemeProjectAssociations,
        options?: RequestOptions,
      ): PageRequest<Page<IssueTypeScreenSchemesProjects>, 'values'> =>
        issueTypeScreenSchemes.getIssueTypeScreenSchemeProjectAssociations(client, parameters, options),
      assignIssueTypeScreenSchemeToProject: (
        parameters: AssignIssueTypeScreenSchemeToProject,
        options?: RequestOptions,
      ): Promise<void> => issueTypeScreenSchemes.assignIssueTypeScreenSchemeToProject(client, parameters, options),
      updateIssueTypeScreenScheme: (parameters: UpdateIssueTypeScreenScheme, options?: RequestOptions): Promise<void> =>
        issueTypeScreenSchemes.updateIssueTypeScreenScheme(client, parameters, options),
      deleteIssueTypeScreenScheme: (parameters: DeleteIssueTypeScreenScheme, options?: RequestOptions): Promise<void> =>
        issueTypeScreenSchemes.deleteIssueTypeScreenScheme(client, parameters, options),
      appendMappingsForIssueTypeScreenScheme: (
        parameters: AppendMappingsForIssueTypeScreenScheme,
        options?: RequestOptions,
      ): Promise<void> => issueTypeScreenSchemes.appendMappingsForIssueTypeScreenScheme(client, parameters, options),
      updateDefaultScreenScheme: (parameters: UpdateDefaultScreenScheme, options?: RequestOptions): Promise<void> =>
        issueTypeScreenSchemes.updateDefaultScreenScheme(client, parameters, options),
      removeMappingsFromIssueTypeScreenScheme: (
        parameters: RemoveMappingsFromIssueTypeScreenScheme,
        options?: RequestOptions,
      ): Promise<void> => issueTypeScreenSchemes.removeMappingsFromIssueTypeScreenScheme(client, parameters, options),
      getProjectsForIssueTypeScreenScheme: (
        parameters: GetProjectsForIssueTypeScreenScheme,
        options?: RequestOptions,
      ): PageRequest<Page<ProjectDetails>, 'values'> =>
        issueTypeScreenSchemes.getProjectsForIssueTypeScreenScheme(client, parameters, options),
    },
    jqlFunctionsApps: {
      getPrecomputations: (
        parameters?: GetPrecomputations,
        options?: RequestOptions,
      ): PageRequest<Page<JqlFunctionPrecomputation>, 'values'> =>
        jqlFunctionsApps.getPrecomputations(client, parameters, options),
      updatePrecomputations: (parameters: UpdatePrecomputations, options?: RequestOptions): Promise<void> =>
        jqlFunctionsApps.updatePrecomputations(client, parameters, options),
      getPrecomputationsByID: (
        parameters: GetPrecomputationsByID,
        options?: RequestOptions,
      ): Promise<JqlFunctionPrecomputationGetByIdResponse> =>
        jqlFunctionsApps.getPrecomputationsByID(client, parameters, options),
    },
    labels: {
      getAllLabels: (parameters?: GetAllLabels, options?: RequestOptions): PageRequest<PageString, 'values'> =>
        labels.getAllLabels(client, parameters, options),
    },
    permissions: {
      getMyPermissions: (parameters?: GetMyPermissions, options?: RequestOptions): Promise<Permissions> =>
        permissions.getMyPermissions(client, parameters, options),
      getAllPermissions: (options?: RequestOptions): Promise<Permissions> =>
        permissions.getAllPermissions(client, options),
      getBulkPermissions: (parameters: GetBulkPermissions, options?: RequestOptions): Promise<BulkPermissionGrants> =>
        permissions.getBulkPermissions(client, parameters, options),
      getPermittedProjects: (
        parameters: GetPermittedProjects,
        options?: RequestOptions,
      ): PageRequest<PermittedProjects, 'projects'> => permissions.getPermittedProjects(client, parameters, options),
    },
    myself: {
      getPreference: (parameters: GetPreference, options?: RequestOptions): Promise<string> =>
        myself.getPreference(client, parameters, options),
      setPreference: (parameters: SetPreference, options?: RequestOptions): Promise<void> =>
        myself.setPreference(client, parameters, options),
      removePreference: (parameters: RemovePreference, options?: RequestOptions): Promise<void> =>
        myself.removePreference(client, parameters, options),
      getLocale: (options?: RequestOptions): Promise<Locale> => myself.getLocale(client, options),
      getCurrentUser: (parameters?: GetCurrentUser, options?: RequestOptions): Promise<DashboardUser> =>
        myself.getCurrentUser(client, parameters, options),
    },
    issueNotificationSchemes: {
      getNotificationSchemes: (
        parameters?: GetNotificationSchemes,
        options?: RequestOptions,
      ): PageRequest<Page<NotificationScheme>, 'values'> =>
        issueNotificationSchemes.getNotificationSchemes(client, parameters, options),
      createNotificationScheme: (
        parameters: CreateNotificationScheme,
        options?: RequestOptions,
      ): Promise<NotificationSchemeId> =>
        issueNotificationSchemes.createNotificationScheme(client, parameters, options),
      getNotificationSchemeToProjectMappings: (
        parameters?: GetNotificationSchemeToProjectMappings,
        options?: RequestOptions,
      ): PageRequest<Page<NotificationSchemeAndProjectMapping>, 'values'> =>
        issueNotificationSchemes.getNotificationSchemeToProjectMappings(client, parameters, options),
      getNotificationScheme: (
        parameters: GetNotificationScheme,
        options?: RequestOptions,
      ): Promise<NotificationScheme> => issueNotificationSchemes.getNotificationScheme(client, parameters, options),
      updateNotificationScheme: (parameters: UpdateNotificationScheme, options?: RequestOptions): Promise<void> =>
        issueNotificationSchemes.updateNotificationScheme(client, parameters, options),
      addNotifications: (parameters: AddNotifications, options?: RequestOptions): Promise<void> =>
        issueNotificationSchemes.addNotifications(client, parameters, options),
      deleteNotificationScheme: (parameters: DeleteNotificationScheme, options?: RequestOptions): Promise<void> =>
        issueNotificationSchemes.deleteNotificationScheme(client, parameters, options),
      removeNotificationFromNotificationScheme: (
        parameters: RemoveNotificationFromNotificationScheme,
        options?: RequestOptions,
      ): Promise<void> =>
        issueNotificationSchemes.removeNotificationFromNotificationScheme(client, parameters, options),
    },
    permissionSchemes: {
      getAllPermissionSchemes: (
        parameters?: GetAllPermissionSchemes,
        options?: RequestOptions,
      ): PageRequest<PermissionSchemes, 'permissionSchemes'> =>
        permissionSchemes.getAllPermissionSchemes(client, parameters, options),
      createPermissionScheme: (
        parameters: CreatePermissionScheme,
        options?: RequestOptions,
      ): Promise<PermissionScheme> => permissionSchemes.createPermissionScheme(client, parameters, options),
      getPermissionScheme: (parameters: GetPermissionScheme, options?: RequestOptions): Promise<PermissionScheme> =>
        permissionSchemes.getPermissionScheme(client, parameters, options),
      updatePermissionScheme: (
        parameters: UpdatePermissionScheme,
        options?: RequestOptions,
      ): Promise<PermissionScheme> => permissionSchemes.updatePermissionScheme(client, parameters, options),
      deletePermissionScheme: (parameters: DeletePermissionScheme, options?: RequestOptions): Promise<void> =>
        permissionSchemes.deletePermissionScheme(client, parameters, options),
      getPermissionSchemeGrants: (
        parameters: GetPermissionSchemeGrants,
        options?: RequestOptions,
      ): PageRequest<PermissionGrants, 'permissions'> =>
        permissionSchemes.getPermissionSchemeGrants(client, parameters, options),
      createPermissionGrant: (parameters: CreatePermissionGrant, options?: RequestOptions): Promise<PermissionGrant> =>
        permissionSchemes.createPermissionGrant(client, parameters, options),
      getPermissionSchemeGrant: (
        parameters: GetPermissionSchemeGrant,
        options?: RequestOptions,
      ): Promise<PermissionGrant> => permissionSchemes.getPermissionSchemeGrant(client, parameters, options),
      deletePermissionSchemeEntity: (
        parameters: DeletePermissionSchemeEntity,
        options?: RequestOptions,
      ): Promise<void> => permissionSchemes.deletePermissionSchemeEntity(client, parameters, options),
    },
    plans: {
      /** @experimental */
      getPlans: (
        parameters?: GetPlans,
        options?: RequestOptions,
      ): PageRequest<PageWithCursorGetPlanResponseForPage, 'values'> => plans.getPlans(client, parameters, options),
      /** @experimental */
      createPlan: (parameters: CreatePlan, options?: RequestOptions): Promise<number> =>
        plans.createPlan(client, parameters, options),
      /** @experimental */
      getPlan: (parameters: GetPlan, options?: RequestOptions): Promise<GetPlanResponse> =>
        plans.getPlan(client, parameters, options),
      /** @experimental */
      updatePlan: (parameters: UpdatePlan, options?: RequestOptions): Promise<void> =>
        plans.updatePlan(client, parameters, options),
      /** @experimental */
      archivePlan: (parameters: ArchivePlan, options?: RequestOptions): Promise<void> =>
        plans.archivePlan(client, parameters, options),
      /** @experimental */
      duplicatePlan: (parameters: DuplicatePlan, options?: RequestOptions): Promise<number> =>
        plans.duplicatePlan(client, parameters, options),
      /** @experimental */
      trashPlan: (parameters: TrashPlan, options?: RequestOptions): Promise<void> =>
        plans.trashPlan(client, parameters, options),
    },
    teamsInPlan: {
      /** @experimental */
      getTeams: (
        parameters: GetTeams,
        options?: RequestOptions,
      ): PageRequest<PageWithCursorGetTeamResponseForPage, 'values'> =>
        teamsInPlan.getTeams(client, parameters, options),
      /** @experimental */
      addAtlassianTeam: (parameters: AddAtlassianTeam, options?: RequestOptions): Promise<void> =>
        teamsInPlan.addAtlassianTeam(client, parameters, options),
      /** @experimental */
      getAtlassianTeam: (parameters: GetAtlassianTeam, options?: RequestOptions): Promise<GetAtlassianTeamResponse> =>
        teamsInPlan.getAtlassianTeam(client, parameters, options),
      /** @experimental */
      updateAtlassianTeam: (parameters: UpdateAtlassianTeam, options?: RequestOptions): Promise<void> =>
        teamsInPlan.updateAtlassianTeam(client, parameters, options),
      /** @experimental */
      removeAtlassianTeam: (parameters: RemoveAtlassianTeam, options?: RequestOptions): Promise<void> =>
        teamsInPlan.removeAtlassianTeam(client, parameters, options),
      /** @experimental */
      createPlanOnlyTeam: (parameters: CreatePlanOnlyTeam, options?: RequestOptions): Promise<number> =>
        teamsInPlan.createPlanOnlyTeam(client, parameters, options),
      /** @experimental */
      getPlanOnlyTeam: (parameters: GetPlanOnlyTeam, options?: RequestOptions): Promise<GetPlanOnlyTeamResponse> =>
        teamsInPlan.getPlanOnlyTeam(client, parameters, options),
      /** @experimental */
      updatePlanOnlyTeam: (parameters: UpdatePlanOnlyTeam, options?: RequestOptions): Promise<void> =>
        teamsInPlan.updatePlanOnlyTeam(client, parameters, options),
      /** @experimental */
      deletePlanOnlyTeam: (parameters: DeletePlanOnlyTeam, options?: RequestOptions): Promise<void> =>
        teamsInPlan.deletePlanOnlyTeam(client, parameters, options),
    },
    policies: {
      /** @experimental */
      listPolicies: (
        parameters?: ListPolicies,
        options?: RequestOptions,
      ): PageRequest<PolicySummaryResponse, 'values'> => policies.listPolicies(client, parameters, options),
      /** @experimental */
      getPolicyState: (parameters: GetPolicyState, options?: RequestOptions): PageRequest<StatePolicyDocument[]> =>
        policies.getPolicyState(client, parameters, options),
      /** @experimental */
      setProjectPolicies: (parameters: SetProjectPolicies, options?: RequestOptions): Promise<void> =>
        policies.setProjectPolicies(client, parameters, options),
      /** @experimental */
      getProjectRules: (parameters: GetProjectRules, options?: RequestOptions): PageRequest<StatePolicyRule[]> =>
        policies.getProjectRules(client, parameters, options),
      /** @experimental */
      validatePolicyApplication: (parameters: ValidatePolicyApplication, options?: RequestOptions): Promise<void> =>
        policies.validatePolicyApplication(client, parameters, options),
      /** @experimental */
      addPolicyToProjects: (
        parameters: AddPolicyToProjects,
        options?: RequestOptions,
      ): Promise<BulkPolicyOperationResponse> => policies.addPolicyToProjects(client, parameters, options),
      /** @experimental */
      removePolicyFromProjects: (
        parameters: RemovePolicyFromProjects,
        options?: RequestOptions,
      ): Promise<BulkPolicyOperationResponse> => policies.removePolicyFromProjects(client, parameters, options),
    },
    issuePriorities: {
      createPriority: (parameters: CreatePriority, options?: RequestOptions): Promise<PriorityId> =>
        issuePriorities.createPriority(client, parameters, options),
      setDefaultPriority: (parameters: SetDefaultPriority, options?: RequestOptions): Promise<void> =>
        issuePriorities.setDefaultPriority(client, parameters, options),
      movePriorities: (parameters: MovePriorities, options?: RequestOptions): Promise<void> =>
        issuePriorities.movePriorities(client, parameters, options),
      searchPriorities: (
        parameters?: SearchPriorities,
        options?: RequestOptions,
      ): PageRequest<Page<Priority>, 'values'> => issuePriorities.searchPriorities(client, parameters, options),
      getPriority: (parameters: GetPriority, options?: RequestOptions): Promise<Priority> =>
        issuePriorities.getPriority(client, parameters, options),
      updatePriority: (parameters: UpdatePriority, options?: RequestOptions): Promise<void> =>
        issuePriorities.updatePriority(client, parameters, options),
      deletePriority: (parameters: DeletePriority, options?: RequestOptions): Promise<TaskProgressObject> =>
        issuePriorities.deletePriority(client, parameters, options),
    },
    prioritySchemes: {
      getPrioritySchemes: (
        parameters?: GetPrioritySchemes,
        options?: RequestOptions,
      ): PageRequest<Page<PrioritySchemeWithPaginatedPrioritiesAndProjects>, 'values'> =>
        prioritySchemes.getPrioritySchemes(client, parameters, options),
      createPriorityScheme: (parameters: CreatePriorityScheme, options?: RequestOptions): Promise<PrioritySchemeId> =>
        prioritySchemes.createPriorityScheme(client, parameters, options),
      getSuggestedPrioritiesForMappings: (
        parameters: GetSuggestedPrioritiesForMappings,
        options?: RequestOptions,
      ): PageRequest<Page<PriorityWithSequence>, 'values'> =>
        prioritySchemes.getSuggestedPrioritiesForMappings(client, parameters, options),
      getAvailablePrioritiesByPriorityScheme: (
        parameters: GetAvailablePrioritiesByPriorityScheme,
        options?: RequestOptions,
      ): PageRequest<Page<PriorityWithSequence>, 'values'> =>
        prioritySchemes.getAvailablePrioritiesByPriorityScheme(client, parameters, options),
      updatePriorityScheme: (
        parameters: UpdatePriorityScheme,
        options?: RequestOptions,
      ): Promise<UpdatePrioritySchemeResponse> => prioritySchemes.updatePriorityScheme(client, parameters, options),
      deletePriorityScheme: (parameters: DeletePriorityScheme, options?: RequestOptions): Promise<void> =>
        prioritySchemes.deletePriorityScheme(client, parameters, options),
      getPrioritiesByPriorityScheme: (
        parameters: GetPrioritiesByPriorityScheme,
        options?: RequestOptions,
      ): PageRequest<Page<PriorityWithSequence>, 'values'> =>
        prioritySchemes.getPrioritiesByPriorityScheme(client, parameters, options),
      getProjectsByPriorityScheme: (
        parameters: GetProjectsByPriorityScheme,
        options?: RequestOptions,
      ): PageRequest<Page<Project>, 'values'> =>
        prioritySchemes.getProjectsByPriorityScheme(client, parameters, options),
    },
    projects: {
      createProject: (parameters: CreateProject, options?: RequestOptions): Promise<ProjectIdentifiers> =>
        projects.createProject(client, parameters, options),
      /** @experimental */
      getRecentProjects: (parameters?: GetRecentProjects, options?: RequestOptions): PageRequest<Project[]> =>
        projects.getRecentProjects(client, parameters, options),
      searchProjects: (parameters?: SearchProjects, options?: RequestOptions): PageRequest<Page<Project>, 'values'> =>
        projects.searchProjects(client, parameters, options),
      getProject: (parameters: GetProject, options?: RequestOptions): Promise<Project> =>
        projects.getProject(client, parameters, options),
      updateProject: (parameters: UpdateProject, options?: RequestOptions): Promise<Project> =>
        projects.updateProject(client, parameters, options),
      deleteProject: (parameters: DeleteProject, options?: RequestOptions): Promise<void> =>
        projects.deleteProject(client, parameters, options),
      archiveProject: (parameters: ArchiveProject, options?: RequestOptions): Promise<void> =>
        projects.archiveProject(client, parameters, options),
      /** @experimental */
      deleteProjectAsync: (parameters: DeleteProjectAsync, options?: RequestOptions): Promise<TaskProgressObject> =>
        projects.deleteProjectAsync(client, parameters, options),
      /** @experimental */
      restoreProject: (parameters: RestoreProject, options?: RequestOptions): Promise<Project> =>
        projects.restoreProject(client, parameters, options),
      getAllStatuses: (parameters: GetAllStatuses, options?: RequestOptions): PageRequest<IssueTypeWithStatus[]> =>
        projects.getAllStatuses(client, parameters, options),
      getHierarchy: (
        parameters: GetHierarchy,
        options?: RequestOptions,
      ): PageRequest<ProjectIssueTypeHierarchy, 'hierarchy'> => projects.getHierarchy(client, parameters, options),
      getNotificationSchemeForProject: (
        parameters: GetNotificationSchemeForProject,
        options?: RequestOptions,
      ): Promise<NotificationScheme> => projects.getNotificationSchemeForProject(client, parameters, options),
    },
    projectTemplates: {
      createProjectWithCustomTemplate: (
        parameters: CreateProjectWithCustomTemplate,
        options?: RequestOptions,
      ): Promise<void> => projectTemplates.createProjectWithCustomTemplate(client, parameters, options),
      /** @experimental */
      editTemplate: (parameters: EditTemplate, options?: RequestOptions): Promise<void> =>
        projectTemplates.editTemplate(client, parameters, options),
      /** @experimental */
      getLiveProjectTemplate: (
        parameters?: GetLiveProjectTemplate,
        options?: RequestOptions,
      ): Promise<ProjectTemplateModel> => projectTemplates.getLiveProjectTemplate(client, parameters, options),
      /** @experimental */
      removeTemplate: (parameters: RemoveTemplate, options?: RequestOptions): Promise<void> =>
        projectTemplates.removeTemplate(client, parameters, options),
      /** @experimental */
      saveTemplate: (parameters: SaveTemplate, options?: RequestOptions): Promise<SaveTemplateResponse> =>
        projectTemplates.saveTemplate(client, parameters, options),
    },
    projectTypes: {
      getAllProjectTypes: (options?: RequestOptions): PageRequest<ProjectType[]> =>
        projectTypes.getAllProjectTypes(client, options),
      getAllAccessibleProjectTypes: (options?: RequestOptions): PageRequest<ProjectType[]> =>
        projectTypes.getAllAccessibleProjectTypes(client, options),
      getProjectTypeByKey: (parameters: GetProjectTypeByKey, options?: RequestOptions): Promise<ProjectType> =>
        projectTypes.getProjectTypeByKey(client, parameters, options),
      getAccessibleProjectTypeByKey: (
        parameters: GetAccessibleProjectTypeByKey,
        options?: RequestOptions,
      ): Promise<ProjectType> => projectTypes.getAccessibleProjectTypeByKey(client, parameters, options),
    },
    projectAvatars: {
      updateProjectAvatar: (parameters: UpdateProjectAvatar, options?: RequestOptions): Promise<void> =>
        projectAvatars.updateProjectAvatar(client, parameters, options),
      deleteProjectAvatar: (parameters: DeleteProjectAvatar, options?: RequestOptions): Promise<void> =>
        projectAvatars.deleteProjectAvatar(client, parameters, options),
      createProjectAvatar: (parameters: CreateProjectAvatar, options?: RequestOptions): Promise<Avatar> =>
        projectAvatars.createProjectAvatar(client, parameters, options),
      getAllProjectAvatars: (parameters: GetAllProjectAvatars, options?: RequestOptions): Promise<ProjectAvatars> =>
        projectAvatars.getAllProjectAvatars(client, parameters, options),
    },
    projectClassificationLevels: {
      /** @experimental */
      getProjectClassificationConfig: (
        parameters: GetProjectClassificationConfig,
        options?: RequestOptions,
      ): Promise<void> => projectClassificationLevels.getProjectClassificationConfig(client, parameters, options),
      /** @experimental */
      getDefaultProjectClassification: (
        parameters: GetDefaultProjectClassification,
        options?: RequestOptions,
      ): Promise<void> => projectClassificationLevels.getDefaultProjectClassification(client, parameters, options),
      /** @experimental */
      updateDefaultProjectClassification: (
        parameters: UpdateDefaultProjectClassification,
        options?: RequestOptions,
      ): Promise<void> => projectClassificationLevels.updateDefaultProjectClassification(client, parameters, options),
      /** @experimental */
      removeDefaultProjectClassification: (
        parameters: RemoveDefaultProjectClassification,
        options?: RequestOptions,
      ): Promise<void> => projectClassificationLevels.removeDefaultProjectClassification(client, parameters, options),
    },
    projectFeatures: {
      getFeaturesForProject: (
        parameters: GetFeaturesForProject,
        options?: RequestOptions,
      ): PageRequest<ContainerForProjectFeatures, 'features'> =>
        projectFeatures.getFeaturesForProject(client, parameters, options),
      toggleFeatureForProject: (
        parameters: ToggleFeatureForProject,
        options?: RequestOptions,
      ): Promise<ContainerForProjectFeatures> => projectFeatures.toggleFeatureForProject(client, parameters, options),
    },
    projectProperties: {
      getProjectPropertyKeys: (
        parameters: GetProjectPropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> => projectProperties.getProjectPropertyKeys(client, parameters, options),
      getProjectProperty: (parameters: GetProjectProperty, options?: RequestOptions): Promise<EntityProperty> =>
        projectProperties.getProjectProperty(client, parameters, options),
      setProjectProperty: (parameters: SetProjectProperty, options?: RequestOptions): Promise<void> =>
        projectProperties.setProjectProperty(client, parameters, options),
      deleteProjectProperty: (parameters: DeleteProjectProperty, options?: RequestOptions): Promise<void> =>
        projectProperties.deleteProjectProperty(client, parameters, options),
    },
    projectRoles: {
      getProjectRoles: (parameters: GetProjectRoles, options?: RequestOptions): Promise<GetProjectRolesModel> =>
        projectRoles.getProjectRoles(client, parameters, options),
      getProjectRole: (parameters: GetProjectRole, options?: RequestOptions): Promise<ProjectRole> =>
        projectRoles.getProjectRole(client, parameters, options),
      getProjectRoleDetails: (
        parameters: GetProjectRoleDetails,
        options?: RequestOptions,
      ): PageRequest<ProjectRoleDetails[]> => projectRoles.getProjectRoleDetails(client, parameters, options),
      getAllProjectRoles: (options?: RequestOptions): PageRequest<ProjectRole[]> =>
        projectRoles.getAllProjectRoles(client, options),
      createProjectRole: (parameters: CreateProjectRole, options?: RequestOptions): Promise<ProjectRole> =>
        projectRoles.createProjectRole(client, parameters, options),
      getProjectRoleById: (parameters: GetProjectRoleById, options?: RequestOptions): Promise<ProjectRole> =>
        projectRoles.getProjectRoleById(client, parameters, options),
      partialUpdateProjectRole: (
        parameters: PartialUpdateProjectRole,
        options?: RequestOptions,
      ): Promise<ProjectRole> => projectRoles.partialUpdateProjectRole(client, parameters, options),
      fullyUpdateProjectRole: (parameters: FullyUpdateProjectRole, options?: RequestOptions): Promise<ProjectRole> =>
        projectRoles.fullyUpdateProjectRole(client, parameters, options),
      deleteProjectRole: (parameters: DeleteProjectRole, options?: RequestOptions): Promise<void> =>
        projectRoles.deleteProjectRole(client, parameters, options),
    },
    projectRoleActors: {
      addActorUsers: (parameters: AddActorUsers, options?: RequestOptions): Promise<ProjectRole> =>
        projectRoleActors.addActorUsers(client, parameters, options),
      setActors: (parameters: SetActors, options?: RequestOptions): Promise<ProjectRole> =>
        projectRoleActors.setActors(client, parameters, options),
      deleteActor: (parameters: DeleteActor, options?: RequestOptions): Promise<void> =>
        projectRoleActors.deleteActor(client, parameters, options),
      getProjectRoleActorsForRole: (
        parameters: GetProjectRoleActorsForRole,
        options?: RequestOptions,
      ): PageRequest<ProjectRole, 'actors'> =>
        projectRoleActors.getProjectRoleActorsForRole(client, parameters, options),
      addProjectRoleActorsToRole: (
        parameters: AddProjectRoleActorsToRole,
        options?: RequestOptions,
      ): Promise<ProjectRole> => projectRoleActors.addProjectRoleActorsToRole(client, parameters, options),
      deleteProjectRoleActorsFromRole: (
        parameters: DeleteProjectRoleActorsFromRole,
        options?: RequestOptions,
      ): Promise<ProjectRole> => projectRoleActors.deleteProjectRoleActorsFromRole(client, parameters, options),
    },
    projectVersions: {
      getProjectVersionsPaginated: (
        parameters: GetProjectVersionsPaginated,
        options?: RequestOptions,
      ): PageRequest<Page<Version>, 'values'> =>
        projectVersions.getProjectVersionsPaginated(client, parameters, options),
      getProjectVersions: (parameters: GetProjectVersions, options?: RequestOptions): PageRequest<Version[]> =>
        projectVersions.getProjectVersions(client, parameters, options),
      createVersion: (parameters: CreateVersion, options?: RequestOptions): Promise<Version> =>
        projectVersions.createVersion(client, parameters, options),
      getVersion: (parameters: GetVersion, options?: RequestOptions): Promise<Version> =>
        projectVersions.getVersion(client, parameters, options),
      updateVersion: (parameters: UpdateVersion, options?: RequestOptions): Promise<Version> =>
        projectVersions.updateVersion(client, parameters, options),
      mergeVersions: (parameters: MergeVersions, options?: RequestOptions): Promise<void> =>
        projectVersions.mergeVersions(client, parameters, options),
      moveVersion: (parameters: MoveVersion, options?: RequestOptions): Promise<Version> =>
        projectVersions.moveVersion(client, parameters, options),
      getVersionRelatedIssues: (
        parameters: GetVersionRelatedIssues,
        options?: RequestOptions,
      ): Promise<VersionIssueCounts> => projectVersions.getVersionRelatedIssues(client, parameters, options),
      getRelatedWork: (parameters: GetRelatedWork, options?: RequestOptions): PageRequest<VersionRelatedWork[]> =>
        projectVersions.getRelatedWork(client, parameters, options),
      createRelatedWork: (parameters: CreateRelatedWork, options?: RequestOptions): Promise<VersionRelatedWork> =>
        projectVersions.createRelatedWork(client, parameters, options),
      updateRelatedWork: (parameters: UpdateRelatedWork, options?: RequestOptions): Promise<VersionRelatedWork> =>
        projectVersions.updateRelatedWork(client, parameters, options),
      deleteAndReplaceVersion: (parameters: DeleteAndReplaceVersion, options?: RequestOptions): Promise<void> =>
        projectVersions.deleteAndReplaceVersion(client, parameters, options),
      getVersionUnresolvedIssues: (
        parameters: GetVersionUnresolvedIssues,
        options?: RequestOptions,
      ): Promise<VersionUnresolvedIssuesCount> =>
        projectVersions.getVersionUnresolvedIssues(client, parameters, options),
      deleteRelatedWork: (parameters: DeleteRelatedWork, options?: RequestOptions): Promise<void> =>
        projectVersions.deleteRelatedWork(client, parameters, options),
    },
    projectEmail: {
      getProjectEmail: (parameters: GetProjectEmail, options?: RequestOptions): Promise<ProjectEmailAddress> =>
        projectEmail.getProjectEmail(client, parameters, options),
      updateProjectEmail: (parameters: UpdateProjectEmail, options?: RequestOptions): Promise<void> =>
        projectEmail.updateProjectEmail(client, parameters, options),
    },
    projectPermissionSchemes: {
      getProjectIssueSecurityScheme: (
        parameters: GetProjectIssueSecurityScheme,
        options?: RequestOptions,
      ): Promise<SecurityScheme> => projectPermissionSchemes.getProjectIssueSecurityScheme(client, parameters, options),
      getAssignedPermissionScheme: (
        parameters: GetAssignedPermissionScheme,
        options?: RequestOptions,
      ): Promise<PermissionScheme> => projectPermissionSchemes.getAssignedPermissionScheme(client, parameters, options),
      assignPermissionScheme: (
        parameters: AssignPermissionScheme,
        options?: RequestOptions,
      ): Promise<PermissionScheme> => projectPermissionSchemes.assignPermissionScheme(client, parameters, options),
      getSecurityLevelsForProject: (
        parameters: GetSecurityLevelsForProject,
        options?: RequestOptions,
      ): PageRequest<ProjectIssueSecurityLevels, 'levels'> =>
        projectPermissionSchemes.getSecurityLevelsForProject(client, parameters, options),
    },
    projectCategories: {
      getAllProjectCategories: (options?: RequestOptions): PageRequest<ProjectCategory[]> =>
        projectCategories.getAllProjectCategories(client, options),
      createProjectCategory: (parameters: CreateProjectCategory, options?: RequestOptions): Promise<ProjectCategory> =>
        projectCategories.createProjectCategory(client, parameters, options),
      getProjectCategoryById: (
        parameters: GetProjectCategoryById,
        options?: RequestOptions,
      ): Promise<ProjectCategory> => projectCategories.getProjectCategoryById(client, parameters, options),
      updateProjectCategory: (
        parameters: UpdateProjectCategory,
        options?: RequestOptions,
      ): Promise<UpdatedProjectCategory> => projectCategories.updateProjectCategory(client, parameters, options),
      removeProjectCategory: (parameters: RemoveProjectCategory, options?: RequestOptions): Promise<void> =>
        projectCategories.removeProjectCategory(client, parameters, options),
    },
    projectKeyAndNameValidation: {
      validateProjectKey: (parameters?: ValidateProjectKey, options?: RequestOptions): Promise<ErrorCollection> =>
        projectKeyAndNameValidation.validateProjectKey(client, parameters, options),
      getValidProjectKey: (parameters?: GetValidProjectKey, options?: RequestOptions): Promise<string> =>
        projectKeyAndNameValidation.getValidProjectKey(client, parameters, options),
      getValidProjectName: (parameters: GetValidProjectName, options?: RequestOptions): Promise<string> =>
        projectKeyAndNameValidation.getValidProjectName(client, parameters, options),
    },
    issueRedaction: {
      redact: (parameters: Redact, options?: RequestOptions): Promise<string> =>
        issueRedaction.redact(client, parameters, options),
      getRedactionStatus: (
        parameters: GetRedactionStatus,
        options?: RequestOptions,
      ): Promise<RedactionJobStatusResponse> => issueRedaction.getRedactionStatus(client, parameters, options),
    },
    issueResolutions: {
      /** @experimental */
      createResolution: (parameters: CreateResolution, options?: RequestOptions): Promise<ResolutionId> =>
        issueResolutions.createResolution(client, parameters, options),
      /** @experimental */
      setDefaultResolution: (parameters: SetDefaultResolution, options?: RequestOptions): Promise<void> =>
        issueResolutions.setDefaultResolution(client, parameters, options),
      /** @experimental */
      moveResolutions: (parameters: MoveResolutions, options?: RequestOptions): Promise<void> =>
        issueResolutions.moveResolutions(client, parameters, options),
      /** @experimental */
      searchResolutions: (
        parameters?: SearchResolutions,
        options?: RequestOptions,
      ): PageRequest<Page<ResolutionJson>, 'values'> => issueResolutions.searchResolutions(client, parameters, options),
      getResolution: (parameters: GetResolution, options?: RequestOptions): Promise<Resolution> =>
        issueResolutions.getResolution(client, parameters, options),
      /** @experimental */
      updateResolution: (parameters: UpdateResolution, options?: RequestOptions): Promise<void> =>
        issueResolutions.updateResolution(client, parameters, options),
      /** @experimental */
      deleteResolution: (parameters: DeleteResolution, options?: RequestOptions): Promise<TaskProgressObject> =>
        issueResolutions.deleteResolution(client, parameters, options),
    },
    screenTabs: {
      /** @experimental */
      getTabsForScreens: (
        parameters?: GetTabsForScreens,
        options?: RequestOptions,
      ): PageRequest<ScreenTabPage, 'values'> => screenTabs.getTabsForScreens(client, parameters, options),
      getAllScreenTabs: (parameters: GetAllScreenTabs, options?: RequestOptions): PageRequest<ScreenableTab[]> =>
        screenTabs.getAllScreenTabs(client, parameters, options),
      addScreenTab: (parameters: AddScreenTab, options?: RequestOptions): Promise<ScreenableTab> =>
        screenTabs.addScreenTab(client, parameters, options),
      renameScreenTab: (parameters: RenameScreenTab, options?: RequestOptions): Promise<ScreenableTab> =>
        screenTabs.renameScreenTab(client, parameters, options),
      deleteScreenTab: (parameters: DeleteScreenTab, options?: RequestOptions): Promise<void> =>
        screenTabs.deleteScreenTab(client, parameters, options),
      moveScreenTab: (parameters: MoveScreenTab, options?: RequestOptions): Promise<void> =>
        screenTabs.moveScreenTab(client, parameters, options),
    },
    screenTabFields: {
      getAllScreenTabFields: (
        parameters: GetAllScreenTabFields,
        options?: RequestOptions,
      ): PageRequest<ScreenableField[]> => screenTabFields.getAllScreenTabFields(client, parameters, options),
      addScreenTabField: (parameters: AddScreenTabField, options?: RequestOptions): Promise<ScreenableField> =>
        screenTabFields.addScreenTabField(client, parameters, options),
      removeScreenTabField: (parameters: RemoveScreenTabField, options?: RequestOptions): Promise<void> =>
        screenTabFields.removeScreenTabField(client, parameters, options),
      moveScreenTabField: (parameters: MoveScreenTabField, options?: RequestOptions): Promise<void> =>
        screenTabFields.moveScreenTabField(client, parameters, options),
    },
    screenSchemes: {
      getScreenSchemes: (
        parameters?: GetScreenSchemes,
        options?: RequestOptions,
      ): PageRequest<Page<ScreenScheme>, 'values'> => screenSchemes.getScreenSchemes(client, parameters, options),
      createScreenScheme: (parameters: CreateScreenScheme, options?: RequestOptions): Promise<ScreenSchemeId> =>
        screenSchemes.createScreenScheme(client, parameters, options),
      updateScreenScheme: (parameters: UpdateScreenScheme, options?: RequestOptions): Promise<void> =>
        screenSchemes.updateScreenScheme(client, parameters, options),
      deleteScreenScheme: (parameters: DeleteScreenScheme, options?: RequestOptions): Promise<void> =>
        screenSchemes.deleteScreenScheme(client, parameters, options),
    },
    serverInfo: {
      getServerInfo: (options?: RequestOptions): Promise<ServerInformation> =>
        serverInfo.getServerInfo(client, options),
    },
    issueNavigatorSettings: {
      getIssueNavigatorDefaultColumns: (options?: RequestOptions): PageRequest<ColumnItem[]> =>
        issueNavigatorSettings.getIssueNavigatorDefaultColumns(client, options),
      setIssueNavigatorDefaultColumns: (
        parameters: SetIssueNavigatorDefaultColumns,
        options?: RequestOptions,
      ): Promise<void> => issueNavigatorSettings.setIssueNavigatorDefaultColumns(client, parameters, options),
    },
    workflowStatuses: {
      getStatuses: (options?: RequestOptions): PageRequest<StatusDetails[]> =>
        workflowStatuses.getStatuses(client, options),
      getStatus: (parameters: GetStatus, options?: RequestOptions): Promise<StatusDetails> =>
        workflowStatuses.getStatus(client, parameters, options),
    },
    workflowStatusCategories: {
      getStatusCategories: (options?: RequestOptions): PageRequest<StatusCategory[]> =>
        workflowStatusCategories.getStatusCategories(client, options),
      getStatusCategory: (parameters: GetStatusCategory, options?: RequestOptions): Promise<StatusCategory> =>
        workflowStatusCategories.getStatusCategory(client, parameters, options),
    },
    status: {
      getStatusesById: (parameters: GetStatusesById, options?: RequestOptions): PageRequest<JiraStatus[]> =>
        status.getStatusesById(client, parameters, options),
      createStatuses: (parameters: CreateStatuses, options?: RequestOptions): Promise<JiraStatus[]> =>
        status.createStatuses(client, parameters, options),
      updateStatuses: (parameters: UpdateStatuses, options?: RequestOptions): Promise<void> =>
        status.updateStatuses(client, parameters, options),
      deleteStatusesById: (parameters: DeleteStatusesById, options?: RequestOptions): Promise<void> =>
        status.deleteStatusesById(client, parameters, options),
      getStatusesByName: (parameters: GetStatusesByName, options?: RequestOptions): PageRequest<JiraStatus[]> =>
        status.getStatusesByName(client, parameters, options),
      searchStatuses: (parameters?: SearchStatuses, options?: RequestOptions): PageRequest<PageOfStatuses, 'values'> =>
        status.searchStatuses(client, parameters, options),
      /**
       * @deprecated Renamed to `searchStatuses`, which calls the same endpoint. This alias is removed in the next major
       *   version.
       */
      search: (parameters?: SearchStatuses, options?: RequestOptions): PageRequest<PageOfStatuses, 'values'> =>
        status.searchStatuses(client, parameters, options),
      getProjectIssueTypeUsagesForStatus: (
        parameters: GetProjectIssueTypeUsagesForStatus,
        options?: RequestOptions,
      ): PageRequest<StatusProjectIssueTypeUsageDTO, 'issueTypes.values'> =>
        status.getProjectIssueTypeUsagesForStatus(client, parameters, options),
      getProjectUsagesForStatus: (
        parameters: GetProjectUsagesForStatus,
        options?: RequestOptions,
      ): PageRequest<StatusProjectUsageDTO, 'projects.values'> =>
        status.getProjectUsagesForStatus(client, parameters, options),
      getWorkflowUsagesForStatus: (
        parameters: GetWorkflowUsagesForStatus,
        options?: RequestOptions,
      ): PageRequest<StatusWorkflowUsageDTO, 'workflows.values'> =>
        status.getWorkflowUsagesForStatus(client, parameters, options),
    },
    tasks: {
      getTask: (parameters: GetTask, options?: RequestOptions): Promise<TaskProgressObject> =>
        tasks.getTask(client, parameters, options),
      /** @experimental */
      cancelTask: (parameters: CancelTask, options?: RequestOptions): Promise<void> =>
        tasks.cancelTask(client, parameters, options),
    },
    uiModificationsApps: {
      getUiModifications: (
        parameters?: GetUiModifications,
        options?: RequestOptions,
      ): PageRequest<Page<UiModificationDetails>, 'values'> =>
        uiModificationsApps.getUiModifications(client, parameters, options),
      createUiModification: (
        parameters: CreateUiModification,
        options?: RequestOptions,
      ): Promise<UiModificationIdentifiers> => uiModificationsApps.createUiModification(client, parameters, options),
      updateUiModification: (parameters: UpdateUiModification, options?: RequestOptions): Promise<void> =>
        uiModificationsApps.updateUiModification(client, parameters, options),
      deleteUiModification: (parameters: DeleteUiModification, options?: RequestOptions): Promise<void> =>
        uiModificationsApps.deleteUiModification(client, parameters, options),
    },
    users: {
      getUser: (parameters: GetUser, options?: RequestOptions): Promise<DashboardUser> =>
        users.getUser(client, parameters, options),
      createUser: (parameters: CreateUser, options?: RequestOptions): Promise<DashboardUser> =>
        users.createUser(client, parameters, options),
      removeUser: (parameters: RemoveUser, options?: RequestOptions): Promise<void> =>
        users.removeUser(client, parameters, options),
      /** @experimental */
      bulkGetUsers: (parameters: BulkGetUsers, options?: RequestOptions): PageRequest<Page<DashboardUser>, 'values'> =>
        users.bulkGetUsers(client, parameters, options),
      /** @experimental */
      getAccountIdsForUsers: (
        parameters?: GetAccountIdsForUsers,
        options?: RequestOptions,
      ): PageRequest<UserMigration[]> => users.getAccountIdsForUsers(client, parameters, options),
      getUserDefaultColumns: (
        parameters?: GetUserDefaultColumns,
        options?: RequestOptions,
      ): PageRequest<ColumnItem[]> => users.getUserDefaultColumns(client, parameters, options),
      setUserColumns: (parameters: SetUserColumns, options?: RequestOptions): Promise<void> =>
        users.setUserColumns(client, parameters, options),
      resetUserColumns: (parameters: ResetUserColumns, options?: RequestOptions): Promise<void> =>
        users.resetUserColumns(client, parameters, options),
      getUserEmail: (parameters: GetUserEmail, options?: RequestOptions): Promise<UnrestrictedUserEmail> =>
        users.getUserEmail(client, parameters, options),
      getUserEmailBulk: (parameters: GetUserEmailBulk, options?: RequestOptions): Promise<UnrestrictedUserEmail> =>
        users.getUserEmailBulk(client, parameters, options),
      getUserGroups: (parameters: GetUserGroups, options?: RequestOptions): PageRequest<GroupName[]> =>
        users.getUserGroups(client, parameters, options),
      getAllUsersDefault: (parameters?: GetAllUsersDefault, options?: RequestOptions): PageRequest<DashboardUser[]> =>
        users.getAllUsersDefault(client, parameters, options),
      getAllUsers: (parameters?: GetAllUsers, options?: RequestOptions): PageRequest<DashboardUser[]> =>
        users.getAllUsers(client, parameters, options),
    },
    userSearch: {
      findBulkAssignableUsers: (
        parameters: FindBulkAssignableUsers,
        options?: RequestOptions,
      ): PageRequest<DashboardUser[]> => userSearch.findBulkAssignableUsers(client, parameters, options),
      findAssignableUsers: (parameters?: FindAssignableUsers, options?: RequestOptions): PageRequest<DashboardUser[]> =>
        userSearch.findAssignableUsers(client, parameters, options),
      findUsersWithAllPermissions: (
        parameters: FindUsersWithAllPermissions,
        options?: RequestOptions,
      ): PageRequest<DashboardUser[]> => userSearch.findUsersWithAllPermissions(client, parameters, options),
      findUsersForPicker: (
        parameters: FindUsersForPicker,
        options?: RequestOptions,
      ): PageRequest<FoundUsers, 'users'> => userSearch.findUsersForPicker(client, parameters, options),
      findUsers: (parameters?: FindUsers, options?: RequestOptions): PageRequest<DashboardUser[]> =>
        userSearch.findUsers(client, parameters, options),
      findUsersByQuery: (
        parameters: FindUsersByQuery,
        options?: RequestOptions,
      ): PageRequest<Page<DashboardUser>, 'values'> => userSearch.findUsersByQuery(client, parameters, options),
      findUserKeysByQuery: (
        parameters: FindUserKeysByQuery,
        options?: RequestOptions,
      ): PageRequest<Page<UserKey>, 'values'> => userSearch.findUserKeysByQuery(client, parameters, options),
      findUsersWithBrowsePermission: (
        parameters?: FindUsersWithBrowsePermission,
        options?: RequestOptions,
      ): PageRequest<DashboardUser[]> => userSearch.findUsersWithBrowsePermission(client, parameters, options),
    },
    userProperties: {
      getUserPropertyKeys: (
        parameters?: GetUserPropertyKeys,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> => userProperties.getUserPropertyKeys(client, parameters, options),
      getUserProperty: (parameters: GetUserProperty, options?: RequestOptions): Promise<EntityProperty> =>
        userProperties.getUserProperty(client, parameters, options),
      setUserProperty: (parameters: SetUserProperty, options?: RequestOptions): Promise<void> =>
        userProperties.setUserProperty(client, parameters, options),
      deleteUserProperty: (parameters: DeleteUserProperty, options?: RequestOptions): Promise<void> =>
        userProperties.deleteUserProperty(client, parameters, options),
    },
    webhooks: {
      getDynamicWebhooksForApp: (
        parameters?: GetDynamicWebhooksForApp,
        options?: RequestOptions,
      ): PageRequest<Page<Webhook>, 'values'> => webhooks.getDynamicWebhooksForApp(client, parameters, options),
      registerDynamicWebhooks: (
        parameters: RegisterDynamicWebhooks,
        options?: RequestOptions,
      ): Promise<ContainerForRegisteredWebhooks> => webhooks.registerDynamicWebhooks(client, parameters, options),
      deleteWebhookById: (parameters: DeleteWebhookById, options?: RequestOptions): Promise<void> =>
        webhooks.deleteWebhookById(client, parameters, options),
      /** @experimental */
      getFailedWebhooks: (
        parameters?: GetFailedWebhooks,
        options?: RequestOptions,
      ): PageRequest<FailedWebhooks, 'values'> => webhooks.getFailedWebhooks(client, parameters, options),
      refreshWebhooks: (parameters: RefreshWebhooks, options?: RequestOptions): Promise<WebhooksExpirationDate> =>
        webhooks.refreshWebhooks(client, parameters, options),
    },
    workflows: {
      readWorkflowFromHistory: (
        parameters: ReadWorkflowFromHistory,
        options?: RequestOptions,
      ): Promise<WorkflowHistoryReadResponseDTO> => workflows.readWorkflowFromHistory(client, parameters, options),
      listWorkflowHistory: (
        parameters: ListWorkflowHistory,
        options?: RequestOptions,
      ): PageRequest<WorkflowHistoryListResponseDTO, 'entries'> =>
        workflows.listWorkflowHistory(client, parameters, options),
      deleteInactiveWorkflow: (parameters: DeleteInactiveWorkflow, options?: RequestOptions): Promise<void> =>
        workflows.deleteInactiveWorkflow(client, parameters, options),
      getWorkflowProjectIssueTypeUsages: (
        parameters: GetWorkflowProjectIssueTypeUsages,
        options?: RequestOptions,
      ): PageRequest<WorkflowProjectIssueTypeUsageDTO, 'issueTypes.values'> =>
        workflows.getWorkflowProjectIssueTypeUsages(client, parameters, options),
      getProjectUsagesForWorkflow: (
        parameters: GetProjectUsagesForWorkflow,
        options?: RequestOptions,
      ): PageRequest<WorkflowProjectUsageDTO, 'projects.values'> =>
        workflows.getProjectUsagesForWorkflow(client, parameters, options),
      getWorkflowSchemeUsagesForWorkflow: (
        parameters: GetWorkflowSchemeUsagesForWorkflow,
        options?: RequestOptions,
      ): PageRequest<WorkflowSchemeUsageDTO, 'workflowSchemes.values'> =>
        workflows.getWorkflowSchemeUsagesForWorkflow(client, parameters, options),
      readWorkflows: (parameters: ReadWorkflows, options?: RequestOptions): Promise<WorkflowReadResponse> =>
        workflows.readWorkflows(client, parameters, options),
      workflowCapabilities: (
        parameters?: WorkflowCapabilities,
        options?: RequestOptions,
      ): Promise<WorkflowCapabilitiesModel> => workflows.workflowCapabilities(client, parameters, options),
      copyWorkflow: (parameters: CopyWorkflow, options?: RequestOptions): Promise<WorkflowCreateResponse> =>
        workflows.copyWorkflow(client, parameters, options),
      createWorkflows: (parameters: CreateWorkflows, options?: RequestOptions): Promise<WorkflowCreateResponse> =>
        workflows.createWorkflows(client, parameters, options),
      validateCreateWorkflows: (
        parameters: ValidateCreateWorkflows,
        options?: RequestOptions,
      ): Promise<WorkflowValidationErrorList> => workflows.validateCreateWorkflows(client, parameters, options),
      /** @deprecated The legacy workflow editor has been removed. This always returns NEW. */
      getDefaultEditor: (options?: RequestOptions): Promise<DefaultWorkflowEditorResponse> =>
        workflows.getDefaultEditor(client, options),
      readWorkflowPreviews: (
        parameters: ReadWorkflowPreviews,
        options?: RequestOptions,
      ): Promise<WorkflowPreviewResponse> => workflows.readWorkflowPreviews(client, parameters, options),
      searchWorkflows: (
        parameters?: SearchWorkflows,
        options?: RequestOptions,
      ): PageRequest<WorkflowSearchResponse, 'values'> => workflows.searchWorkflows(client, parameters, options),
      updateWorkflows: (parameters: UpdateWorkflows, options?: RequestOptions): Promise<WorkflowUpdateResponse> =>
        workflows.updateWorkflows(client, parameters, options),
      validateUpdateWorkflows: (
        parameters: ValidateUpdateWorkflows,
        options?: RequestOptions,
      ): Promise<WorkflowValidationErrorList> => workflows.validateUpdateWorkflows(client, parameters, options),
    },
    workflowTransitionRules: {
      getWorkflowTransitionRuleConfigurations: (
        parameters: GetWorkflowTransitionRuleConfigurations,
        options?: RequestOptions,
      ): PageRequest<Page<WorkflowTransitionRules>, 'values'> =>
        workflowTransitionRules.getWorkflowTransitionRuleConfigurations(client, parameters, options),
      updateWorkflowTransitionRuleConfigurations: (
        parameters: UpdateWorkflowTransitionRuleConfigurations,
        options?: RequestOptions,
      ): Promise<WorkflowTransitionRulesUpdateErrors> =>
        workflowTransitionRules.updateWorkflowTransitionRuleConfigurations(client, parameters, options),
      deleteWorkflowTransitionRuleConfigurations: (
        parameters: DeleteWorkflowTransitionRuleConfigurations,
        options?: RequestOptions,
      ): Promise<WorkflowTransitionRulesUpdateErrors> =>
        workflowTransitionRules.deleteWorkflowTransitionRuleConfigurations(client, parameters, options),
    },
    workflowSchemes: {
      getAllWorkflowSchemes: (
        parameters?: GetAllWorkflowSchemes,
        options?: RequestOptions,
      ): PageRequest<Page<WorkflowScheme>, 'values'> =>
        workflowSchemes.getAllWorkflowSchemes(client, parameters, options),
      createWorkflowScheme: (parameters: CreateWorkflowScheme, options?: RequestOptions): Promise<WorkflowScheme> =>
        workflowSchemes.createWorkflowScheme(client, parameters, options),
      /** @experimental */
      switchWorkflowSchemeForProject: (
        parameters: SwitchWorkflowSchemeForProject,
        options?: RequestOptions,
      ): Promise<TaskProgressObject> => workflowSchemes.switchWorkflowSchemeForProject(client, parameters, options),
      readWorkflowSchemes: (
        parameters: ReadWorkflowSchemes,
        options?: RequestOptions,
      ): Promise<WorkflowSchemeReadResponse[]> => workflowSchemes.readWorkflowSchemes(client, parameters, options),
      updateSchemes: (parameters: UpdateSchemes, options?: RequestOptions): Promise<TaskProgressObject> =>
        workflowSchemes.updateSchemes(client, parameters, options),
      getRequiredWorkflowSchemeMappings: (
        parameters: GetRequiredWorkflowSchemeMappings,
        options?: RequestOptions,
      ): Promise<WorkflowSchemeUpdateRequiredMappingsResponse> =>
        workflowSchemes.getRequiredWorkflowSchemeMappings(client, parameters, options),
      getWorkflowScheme: (parameters: GetWorkflowScheme, options?: RequestOptions): Promise<WorkflowScheme> =>
        workflowSchemes.getWorkflowScheme(client, parameters, options),
      updateWorkflowScheme: (parameters: UpdateWorkflowScheme, options?: RequestOptions): Promise<WorkflowScheme> =>
        workflowSchemes.updateWorkflowScheme(client, parameters, options),
      deleteWorkflowScheme: (parameters: DeleteWorkflowScheme, options?: RequestOptions): Promise<void> =>
        workflowSchemes.deleteWorkflowScheme(client, parameters, options),
      getDefaultWorkflow: (parameters: GetDefaultWorkflow, options?: RequestOptions): Promise<DefaultWorkflow> =>
        workflowSchemes.getDefaultWorkflow(client, parameters, options),
      updateDefaultWorkflow: (parameters: UpdateDefaultWorkflow, options?: RequestOptions): Promise<WorkflowScheme> =>
        workflowSchemes.updateDefaultWorkflow(client, parameters, options),
      deleteDefaultWorkflow: (parameters: DeleteDefaultWorkflow, options?: RequestOptions): Promise<WorkflowScheme> =>
        workflowSchemes.deleteDefaultWorkflow(client, parameters, options),
      getWorkflowSchemeIssueType: (
        parameters: GetWorkflowSchemeIssueType,
        options?: RequestOptions,
      ): Promise<IssueTypeWorkflowMapping> => workflowSchemes.getWorkflowSchemeIssueType(client, parameters, options),
      setWorkflowSchemeIssueType: (
        parameters: SetWorkflowSchemeIssueType,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> => workflowSchemes.setWorkflowSchemeIssueType(client, parameters, options),
      deleteWorkflowSchemeIssueType: (
        parameters: DeleteWorkflowSchemeIssueType,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> => workflowSchemes.deleteWorkflowSchemeIssueType(client, parameters, options),
      getWorkflow: (parameters: GetWorkflow, options?: RequestOptions): Promise<IssueTypesWorkflowMapping> =>
        workflowSchemes.getWorkflow(client, parameters, options),
      updateWorkflowMapping: (parameters: UpdateWorkflowMapping, options?: RequestOptions): Promise<WorkflowScheme> =>
        workflowSchemes.updateWorkflowMapping(client, parameters, options),
      deleteWorkflowMapping: (parameters: DeleteWorkflowMapping, options?: RequestOptions): Promise<void> =>
        workflowSchemes.deleteWorkflowMapping(client, parameters, options),
      getProjectUsagesForWorkflowScheme: (
        parameters: GetProjectUsagesForWorkflowScheme,
        options?: RequestOptions,
      ): PageRequest<WorkflowSchemeProjectUsageDTO, 'projects.values'> =>
        workflowSchemes.getProjectUsagesForWorkflowScheme(client, parameters, options),
    },
    workflowSchemeProjectAssociations: {
      getWorkflowSchemeProjectAssociations: (
        parameters: GetWorkflowSchemeProjectAssociations,
        options?: RequestOptions,
      ): PageRequest<ContainerOfWorkflowSchemeAssociations, 'values'> =>
        workflowSchemeProjectAssociations.getWorkflowSchemeProjectAssociations(client, parameters, options),
      assignSchemeToProject: (parameters: AssignSchemeToProject, options?: RequestOptions): Promise<void> =>
        workflowSchemeProjectAssociations.assignSchemeToProject(client, parameters, options),
    },
    workflowSchemeDrafts: {
      createWorkflowSchemeDraftFromParent: (
        parameters: CreateWorkflowSchemeDraftFromParent,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> =>
        workflowSchemeDrafts.createWorkflowSchemeDraftFromParent(client, parameters, options),
      getWorkflowSchemeDraft: (parameters: GetWorkflowSchemeDraft, options?: RequestOptions): Promise<WorkflowScheme> =>
        workflowSchemeDrafts.getWorkflowSchemeDraft(client, parameters, options),
      updateWorkflowSchemeDraft: (
        parameters: UpdateWorkflowSchemeDraft,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> => workflowSchemeDrafts.updateWorkflowSchemeDraft(client, parameters, options),
      deleteWorkflowSchemeDraft: (parameters: DeleteWorkflowSchemeDraft, options?: RequestOptions): Promise<void> =>
        workflowSchemeDrafts.deleteWorkflowSchemeDraft(client, parameters, options),
      getDraftDefaultWorkflow: (
        parameters: GetDraftDefaultWorkflow,
        options?: RequestOptions,
      ): Promise<DefaultWorkflow> => workflowSchemeDrafts.getDraftDefaultWorkflow(client, parameters, options),
      updateDraftDefaultWorkflow: (
        parameters: UpdateDraftDefaultWorkflow,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> => workflowSchemeDrafts.updateDraftDefaultWorkflow(client, parameters, options),
      deleteDraftDefaultWorkflow: (
        parameters: DeleteDraftDefaultWorkflow,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> => workflowSchemeDrafts.deleteDraftDefaultWorkflow(client, parameters, options),
      getWorkflowSchemeDraftIssueType: (
        parameters: GetWorkflowSchemeDraftIssueType,
        options?: RequestOptions,
      ): Promise<IssueTypeWorkflowMapping> =>
        workflowSchemeDrafts.getWorkflowSchemeDraftIssueType(client, parameters, options),
      setWorkflowSchemeDraftIssueType: (
        parameters: SetWorkflowSchemeDraftIssueType,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> => workflowSchemeDrafts.setWorkflowSchemeDraftIssueType(client, parameters, options),
      deleteWorkflowSchemeDraftIssueType: (
        parameters: DeleteWorkflowSchemeDraftIssueType,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> =>
        workflowSchemeDrafts.deleteWorkflowSchemeDraftIssueType(client, parameters, options),
      publishDraftWorkflowScheme: (parameters: PublishDraftWorkflowScheme, options?: RequestOptions): Promise<void> =>
        workflowSchemeDrafts.publishDraftWorkflowScheme(client, parameters, options),
      getDraftWorkflow: (parameters: GetDraftWorkflow, options?: RequestOptions): Promise<IssueTypesWorkflowMapping> =>
        workflowSchemeDrafts.getDraftWorkflow(client, parameters, options),
      updateDraftWorkflowMapping: (
        parameters: UpdateDraftWorkflowMapping,
        options?: RequestOptions,
      ): Promise<WorkflowScheme> => workflowSchemeDrafts.updateDraftWorkflowMapping(client, parameters, options),
      deleteDraftWorkflowMapping: (parameters: DeleteDraftWorkflowMapping, options?: RequestOptions): Promise<void> =>
        workflowSchemeDrafts.deleteDraftWorkflowMapping(client, parameters, options),
    },
    appProperties: {
      getAddonProperties: (
        parameters: GetAddonProperties,
        options?: RequestOptions,
      ): PageRequest<PropertyKeys, 'keys'> => appProperties.getAddonProperties(client, parameters, options),
      getAddonProperty: (parameters: GetAddonProperty, options?: RequestOptions): Promise<EntityProperty> =>
        appProperties.getAddonProperty(client, parameters, options),
      putAddonProperty: (parameters: PutAddonProperty, options?: RequestOptions): Promise<OperationMessage> =>
        appProperties.putAddonProperty(client, parameters, options),
      deleteAddonProperty: (parameters: DeleteAddonProperty, options?: RequestOptions): Promise<void> =>
        appProperties.deleteAddonProperty(client, parameters, options),
      getForgeAppPropertyKeys: (options?: RequestOptions): Promise<GetForgeAppPropertyKeys> =>
        appProperties.getForgeAppPropertyKeys(client, options),
      getForgeAppProperty: (
        parameters: GetForgeAppProperty,
        options?: RequestOptions,
      ): Promise<GetForgeAppPropertyModel> => appProperties.getForgeAppProperty(client, parameters, options),
      putForgeAppProperty: (parameters: PutForgeAppProperty, options?: RequestOptions): Promise<OperationMessage> =>
        appProperties.putForgeAppProperty(client, parameters, options),
      deleteForgeAppProperty: (parameters: DeleteForgeAppProperty, options?: RequestOptions): Promise<void> =>
        appProperties.deleteForgeAppProperty(client, parameters, options),
    },
    dynamicModules: {
      getModules: (options?: RequestOptions): PageRequest<ConnectModules, 'modules'> =>
        dynamicModules.getModules(client, options),
      registerModules: (parameters: RegisterModules, options?: RequestOptions): Promise<void> =>
        dynamicModules.registerModules(client, parameters, options),
      removeModules: (parameters: RemoveModules, options?: RequestOptions): Promise<void> =>
        dynamicModules.removeModules(client, parameters, options),
    },
    appMigration: {
      updateIssueFields: (parameters: UpdateIssueFields, options?: RequestOptions): Promise<void> =>
        appMigration.updateIssueFields(client, parameters, options),
      updateEntityPropertiesValue: (parameters: UpdateEntityPropertiesValue, options?: RequestOptions): Promise<void> =>
        appMigration.updateEntityPropertiesValue(client, parameters, options),
      workflowRuleSearch: (
        parameters: WorkflowRuleSearch,
        options?: RequestOptions,
      ): Promise<WorkflowRulesSearchDetails> => appMigration.workflowRuleSearch(client, parameters, options),
    },
    migrationOfConnectModulesToForge: {
      fetchMigrationTask: (parameters: FetchMigrationTask, options?: RequestOptions): Promise<TaskProgress> =>
        migrationOfConnectModulesToForge.fetchMigrationTask(client, parameters, options),
      submitTask: (parameters: SubmitTask, options?: RequestOptions): Promise<void> =>
        migrationOfConnectModulesToForge.submitTask(client, parameters, options),
    },
    serviceRegistry: {
      /** @experimental */
      getServices: (parameters: GetServices, options?: RequestOptions): PageRequest<ServiceRegistry[]> =>
        serviceRegistry.getServices(client, parameters, options),
    },
    api: {
      getWorklogsByIssueIdAndWorklogId: (
        parameters: GetWorklogsByIssueIdAndWorklogId,
        options?: RequestOptions,
      ): PageRequest<BulkWorklogKeyResponse, 'worklogs'> =>
        api.getWorklogsByIssueIdAndWorklogId(client, parameters, options),
    },
  };

  return { endpoints, client };
}
type Endpoints<F extends object> = ReturnType<typeof createEndpoints<F>>['endpoints'];
type Input = NonNullable<EditIssue['fields']>;
type Tools<F extends object> = ReturnType<
  typeof issueTools<
    WithFields<Issue, F>,
    NonNullable<WriteFields<EditIssue, F>['fields']>,
    Input['description'],
    NonNullable<AddComment['body']>,
    Attachment[],
    Comment,
    WriteFields<CreateIssue, F>,
    CreatedIssue
  >
>;
function shortcuts<F extends object>(issue: Tools<F>['issue']) {
  return {
    assign: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['assign']>]
        | [input: { issueIdOrKey: string; user: Parameters<ReturnType<Tools<F>['issue']>['assign']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['assign']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).assign(...(values as Parameters<ReturnType<Tools<F>['issue']>['assign']>));
      }

      return issue(input.issueIdOrKey).assign(input.user);
    },
    unassign: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['unassign']>]
        | [input: { issueIdOrKey: string }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['unassign']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).unassign(...(values as Parameters<ReturnType<Tools<F>['issue']>['unassign']>));
      }

      return issue(input.issueIdOrKey).unassign();
    },
    assignToMe: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['assignToMe']>]
        | [input: { issueIdOrKey: string }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['assignToMe']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).assignToMe(...(values as Parameters<ReturnType<Tools<F>['issue']>['assignToMe']>));
      }

      return issue(input.issueIdOrKey).assignToMe();
    },
    transition: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['transition']>]
        | [input: { issueIdOrKey: string; id: Parameters<ReturnType<Tools<F>['issue']>['transition']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['transition']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).transition(...(values as Parameters<ReturnType<Tools<F>['issue']>['transition']>));
      }

      return issue(input.issueIdOrKey).transition(input.id);
    },
    setFields: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setFields']>]
        | [input: { issueIdOrKey: string; fields: Parameters<ReturnType<Tools<F>['issue']>['setFields']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setFields']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setFields(...(values as Parameters<ReturnType<Tools<F>['issue']>['setFields']>));
      }

      return issue(input.issueIdOrKey).setFields(input.fields);
    },
    setPriority: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setPriority']>]
        | [input: { issueIdOrKey: string; priority: Parameters<ReturnType<Tools<F>['issue']>['setPriority']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setPriority']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setPriority(...(values as Parameters<ReturnType<Tools<F>['issue']>['setPriority']>));
      }

      return issue(input.issueIdOrKey).setPriority(input.priority);
    },
    setSummary: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setSummary']>]
        | [input: { issueIdOrKey: string; summary: Parameters<ReturnType<Tools<F>['issue']>['setSummary']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setSummary']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setSummary(...(values as Parameters<ReturnType<Tools<F>['issue']>['setSummary']>));
      }

      return issue(input.issueIdOrKey).setSummary(input.summary);
    },
    setDescription: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setDescription']>]
        | [input: { issueIdOrKey: string; description: Parameters<ReturnType<Tools<F>['issue']>['setDescription']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setDescription']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setDescription(...(values as Parameters<ReturnType<Tools<F>['issue']>['setDescription']>));
      }

      return issue(input.issueIdOrKey).setDescription(input.description);
    },
    setDueDate: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setDueDate']>]
        | [input: { issueIdOrKey: string; dueDate: Parameters<ReturnType<Tools<F>['issue']>['setDueDate']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setDueDate']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setDueDate(...(values as Parameters<ReturnType<Tools<F>['issue']>['setDueDate']>));
      }

      return issue(input.issueIdOrKey).setDueDate(input.dueDate);
    },
    addLabels: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['addLabels']>]
        | [input: { issueIdOrKey: string; labels: Parameters<ReturnType<Tools<F>['issue']>['addLabels']> }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['addLabels']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).addLabels(...(values as Parameters<ReturnType<Tools<F>['issue']>['addLabels']>));
      }

      return issue(input.issueIdOrKey).addLabels(...input.labels);
    },
    removeLabels: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['removeLabels']>]
        | [input: { issueIdOrKey: string; labels: Parameters<ReturnType<Tools<F>['issue']>['removeLabels']> }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['removeLabels']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).removeLabels(...(values as Parameters<ReturnType<Tools<F>['issue']>['removeLabels']>));
      }

      return issue(input.issueIdOrKey).removeLabels(...input.labels);
    },
    setLabels: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setLabels']>]
        | [input: { issueIdOrKey: string; labels: Parameters<ReturnType<Tools<F>['issue']>['setLabels']> }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setLabels']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setLabels(...(values as Parameters<ReturnType<Tools<F>['issue']>['setLabels']>));
      }

      return issue(input.issueIdOrKey).setLabels(...input.labels);
    },
    addComponents: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['addComponents']>]
        | [input: { issueIdOrKey: string; components: Parameters<ReturnType<Tools<F>['issue']>['addComponents']> }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['addComponents']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).addComponents(...(values as Parameters<ReturnType<Tools<F>['issue']>['addComponents']>));
      }

      return issue(input.issueIdOrKey).addComponents(...input.components);
    },
    removeComponents: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['removeComponents']>]
        | [input: { issueIdOrKey: string; components: Parameters<ReturnType<Tools<F>['issue']>['removeComponents']> }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['removeComponents']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).removeComponents(
          ...(values as Parameters<ReturnType<Tools<F>['issue']>['removeComponents']>),
        );
      }

      return issue(input.issueIdOrKey).removeComponents(...input.components);
    },
    setComponents: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setComponents']>]
        | [input: { issueIdOrKey: string; components: Parameters<ReturnType<Tools<F>['issue']>['setComponents']> }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setComponents']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setComponents(...(values as Parameters<ReturnType<Tools<F>['issue']>['setComponents']>));
      }

      return issue(input.issueIdOrKey).setComponents(...input.components);
    },
    watch: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['watch']>]
        | [input: { issueIdOrKey: string; user?: Parameters<ReturnType<Tools<F>['issue']>['watch']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['watch']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).watch(...(values as Parameters<ReturnType<Tools<F>['issue']>['watch']>));
      }

      return issue(input.issueIdOrKey).watch(input.user);
    },
    unwatch: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['unwatch']>]
        | [input: { issueIdOrKey: string; user?: Parameters<ReturnType<Tools<F>['issue']>['unwatch']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['unwatch']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).unwatch(...(values as Parameters<ReturnType<Tools<F>['issue']>['unwatch']>));
      }

      return issue(input.issueIdOrKey).unwatch(input.user);
    },
    vote: (
      ...args:
        [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['vote']>] | [input: { issueIdOrKey: string }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['vote']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).vote(...(values as Parameters<ReturnType<Tools<F>['issue']>['vote']>));
      }

      return issue(input.issueIdOrKey).vote();
    },
    unvote: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['unvote']>]
        | [input: { issueIdOrKey: string }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['unvote']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).unvote(...(values as Parameters<ReturnType<Tools<F>['issue']>['unvote']>));
      }

      return issue(input.issueIdOrKey).unvote();
    },
    addComment: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['addComment']>]
        | [input: { issueIdOrKey: string; body: Parameters<ReturnType<Tools<F>['issue']>['addComment']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['addComment']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).addComment(...(values as Parameters<ReturnType<Tools<F>['issue']>['addComment']>));
      }

      return issue(input.issueIdOrKey).addComment(input.body);
    },
    addAttachment: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['addAttachment']>]
        | [input: { issueIdOrKey: string; file: Parameters<ReturnType<Tools<F>['issue']>['addAttachment']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['addAttachment']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).addAttachment(...(values as Parameters<ReturnType<Tools<F>['issue']>['addAttachment']>));
      }

      return issue(input.issueIdOrKey).addAttachment(input.file);
    },
    link: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['link']>]
        | [
            input: {
              issueIdOrKey: string;
              other: Parameters<ReturnType<Tools<F>['issue']>['link']>[0];
              name: Parameters<ReturnType<Tools<F>['issue']>['link']>[1];
            },
          ]
    ): ReturnType<ReturnType<Tools<F>['issue']>['link']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).link(...(values as Parameters<ReturnType<Tools<F>['issue']>['link']>));
      }

      return issue(input.issueIdOrKey).link(input.other, input.name);
    },
    unlink: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['unlink']>]
        | [input: { issueIdOrKey: string; linkId: Parameters<ReturnType<Tools<F>['issue']>['unlink']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['unlink']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).unlink(...(values as Parameters<ReturnType<Tools<F>['issue']>['unlink']>));
      }

      return issue(input.issueIdOrKey).unlink(input.linkId);
    },
    moveToSprint: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['moveToSprint']>]
        | [input: { issueIdOrKey: string; sprintId: Parameters<ReturnType<Tools<F>['issue']>['moveToSprint']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['moveToSprint']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).moveToSprint(...(values as Parameters<ReturnType<Tools<F>['issue']>['moveToSprint']>));
      }

      return issue(input.issueIdOrKey).moveToSprint(input.sprintId);
    },
    moveToBacklog: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['moveToBacklog']>]
        | [input: { issueIdOrKey: string }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['moveToBacklog']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).moveToBacklog(...(values as Parameters<ReturnType<Tools<F>['issue']>['moveToBacklog']>));
      }

      return issue(input.issueIdOrKey).moveToBacklog();
    },
    moveToEpic: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['moveToEpic']>]
        | [input: { issueIdOrKey: string; epic: Parameters<ReturnType<Tools<F>['issue']>['moveToEpic']>[0] }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['moveToEpic']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).moveToEpic(...(values as Parameters<ReturnType<Tools<F>['issue']>['moveToEpic']>));
      }

      return issue(input.issueIdOrKey).moveToEpic(input.epic);
    },
    removeFromEpic: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['removeFromEpic']>]
        | [input: { issueIdOrKey: string }]
    ): ReturnType<ReturnType<Tools<F>['issue']>['removeFromEpic']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).removeFromEpic(...(values as Parameters<ReturnType<Tools<F>['issue']>['removeFromEpic']>));
      }

      return issue(input.issueIdOrKey).removeFromEpic();
    },
    setStoryPoints: (
      ...args:
        | [issueIdOrKey: string, ...Parameters<ReturnType<Tools<F>['issue']>['setStoryPoints']>]
        | [
            input: {
              issueIdOrKey: string;
              value: Parameters<ReturnType<Tools<F>['issue']>['setStoryPoints']>[0];
              boardId: Parameters<ReturnType<Tools<F>['issue']>['setStoryPoints']>[1];
            },
          ]
    ): ReturnType<ReturnType<Tools<F>['issue']>['setStoryPoints']> => {
      const [input, ...values] = args;

      if (typeof input === 'string') {
        return issue(input).setStoryPoints(...(values as Parameters<ReturnType<Tools<F>['issue']>['setStoryPoints']>));
      }

      return issue(input.issueIdOrKey).setStoryPoints(input.value, input.boardId);
    },
  };
}
function issueChildren(issueIdOrKey: string, client: Client) {
  return {
    comments: () => issueComments.getComments(client, { issueIdOrKey }),
    comment: (id: string) => resource(o => issueComments.getComment(client, { issueIdOrKey, id }, o)),
  };
}

function bulkMethods<F extends object>(endpoints: Endpoints<F>) {
  const task = (taskId: string) =>
    progressTask(taskId, o => endpoints.issueBulkOperations.getBulkOperationProgress({ taskId }, o));
  function submit<P>(method: (p: P, o?: RequestOptions) => Promise<{ taskId?: string }>) {
    return async (p: P, o?: RequestOptions) => {
      const { taskId } = await method(p, o);

      if (!taskId) {
        throw new Error('Jira omitted the bulk task ID');
      }

      return task(taskId);
    };
  }

  return {
    /** @experimental */
    getMany: (
      keys: readonly string[],
      parameters: Omit<BulkFetchIssues, 'issueIdsOrKeys'> = {},
      options?: RequestOptions,
    ) =>
      getMany<WithFields<Issue, F>>(
        keys,
        (issueIdsOrKeys, o) =>
          endpoints.issues.bulkFetchIssues({ ...parameters, issueIdsOrKeys }, o) as Promise<
            WithIssues<BulkIssueResults, F> & { issues?: WithFields<Issue, F>[] }
          >,
        options,
      ),
    /** @experimental */
    task: (taskId: string) => ({
      ...progressTask(taskId, o => endpoints.tasks.getTask({ taskId }, o)),
      cancel: (options?: RequestOptions) => endpoints.tasks.cancelTask({ taskId }, options),
    }),
    /** @experimental */
    bulk: {
      task,
      edit: submit(endpoints.issueBulkOperations.submitBulkEdit),
      delete: submit(endpoints.issueBulkOperations.submitBulkDelete),
      watch: submit(endpoints.issueBulkOperations.submitBulkWatch),
      unwatch: submit(endpoints.issueBulkOperations.submitBulkUnwatch),
      transition: submit(endpoints.issueBulkOperations.submitBulkTransition),
      move: submit(endpoints.issueBulkOperations.submitBulkMove),
    },
  };
}

function resourceBindings<F extends object>(endpoints: Endpoints<F>) {
  return {
    /** @experimental */
    project: (projectIdOrKey: string) => ({
      ...resource(o => endpoints.projects.getProject({ projectIdOrKey }, o)),
      versions: () => endpoints.projectVersions.getProjectVersionsPaginated({ projectIdOrKey }),
      components: () => endpoints.projectComponents.getProjectComponents({ projectIdOrKey }),
    }),
    /** @experimental */
    version: (id: string) => resource(o => endpoints.projectVersions.getVersion({ id }, o)),
    /** @experimental */
    attachment: (id: string) => resource(o => endpoints.issueAttachments.getAttachment({ id }, o)),
    /** @experimental */
    user: (id: string) => resource(o => endpoints.users.getUser({ accountId: id }, o)),
    ...bulkMethods<F>(endpoints),
  };
}
type BoundIssue<F extends object> = (key: string) => ReturnType<Tools<F>['issue']> & ReturnType<typeof issueChildren>;
type Resources<F extends object> = ReturnType<typeof resourceBindings<F>> & {
  /** @experimental */
  issue: BoundIssue<F> & ReturnType<typeof shortcuts<F>>;
  issues: BoundIssue<F> & Pick<Tools<F>, 'create'> & Pick<ReturnType<typeof resourceBindings<F>>, 'getMany'>;
};
function bindResources<F extends object>(endpoints: Endpoints<F>, client: Client): Resources<F> {
  const { customFields } = endpoints;
  const tools = issueTools<
    WithFields<Issue, F>,
    NonNullable<WriteFields<EditIssue, F>['fields']>,
    Input['description'],
    NonNullable<AddComment['body']>,
    Attachment[],
    Comment,
    WriteFields<CreateIssue, F>,
    CreatedIssue
  >({
    read: (issueIdOrKey, selection, options) =>
      issues.getIssue(
        client,
        {
          issueIdOrKey,
          fields: selection.fields?.slice(),
          expand: selection.expand?.slice(),
        },
        options,
      ) as Promise<WithFields<Issue, F>>,
    edit: (issueIdOrKey, payload, options) =>
      issues.editIssue(client, { issueIdOrKey, ...payload } as EditIssue, options),
    create: (payload, options) => endpoints.issues.createIssue(payload, options),
    createdKey: result => {
      const key = result.key;

      if (!key) {
        throw new Error('Jira did not return a created issue ID');
      }

      return key;
    },
    assign: (issueIdOrKey, user, options) => issues.assignIssue(client, { issueIdOrKey, accountId: user }, options),
    current: async options => {
      const value = (await myself.getCurrentUser(client, undefined, options)).accountId;

      if (!value) {
        throw new Error('Jira did not identify the current user');
      }

      return value;
    },
    transition: (issueIdOrKey, id, options) =>
      issues.doTransition(client, { issueIdOrKey, transition: { id } }, options),
    vote: (issueIdOrKey, add, options) => issueVotes[add ? 'addVote' : 'removeVote'](client, { issueIdOrKey }, options),
    watch: (issueIdOrKey, user, add, options) =>
      add
        ? issueWatchers.addWatcher(client, { issueIdOrKey, body: user }, options)
        : issueWatchers.removeWatcher(client, { issueIdOrKey, accountId: user }, options),
    comment: (issueIdOrKey, body, options) => issueComments.addComment(client, { issueIdOrKey, body }, options),
    attachment: (issueIdOrKey, attachments, options) =>
      issueAttachments.addAttachment(client, { issueIdOrKey, attachments }, options),
    link: (key, other, name, options) =>
      issueLinks.linkIssues(client, { type: { name }, outwardIssue: { key }, inwardIssue: { key: other } }, options),
    unlink: (linkId, options) => issueLinks.deleteIssueLink(client, { linkId }, options),
    sprint: (key, sprintId, options) =>
      agileSprint.moveIssuesToSprintAndRank(client, { sprintId, issues: [key] }, options),
    backlog: (key, options) => agileBacklog.moveIssuesToBacklog(client, { issues: [key] }, options),
    epic: (key, parent, options) =>
      issues.editIssue(
        client,
        { issueIdOrKey: key, fields: { parent: parent ? { key: parent } : null } } as EditIssue,
        options,
      ),
    points: async (issueIdOrKey, boardId, value, options) => {
      const field = await customFields.resolveStoryPoints(boardId);
      options.signal?.throwIfAborted();

      if (!field) {
        throw new Error('The board does not estimate in Story Points');
      }

      return agileIssues.estimateIssueForBoard(client, { issueIdOrKey, boardId, value: String(value) }, options);
    },
  });
  const issue = (key: string) => ({ ...tools.issue(key), ...issueChildren(key, client) });
  const resources = resourceBindings<F>(endpoints);

  return {
    ...resources,
    issue: Object.assign((key: string) => issue(key), shortcuts<F>(tools.issue)),
    issues: Object.assign(issue, { create: tools.create, getMany: resources.getMany }),
  };
}
export type CloudClient<F extends object = {}> = Endpoints<F> & Resources<F>;
export function createCloudClient<F extends object = {}>(
  clientConfig: (ClientConfig | Client) & FieldConfig<F>,
): CloudClient<NoInfer<F>> {
  const { endpoints, client } = createEndpoints<F>(clientConfig);
  const resources = bindResources<F>(endpoints, client);

  return { ...endpoints, ...resources, issues: Object.assign(resources.issues, endpoints.issues) };
}

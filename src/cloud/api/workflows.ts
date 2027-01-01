import { type PageRequest, requestPages } from '#/core/pageRequest';
import {
  WorkflowHistoryReadResponseDTOSchema,
  type WorkflowHistoryReadResponseDTO,
} from '../models/workflowHistoryReadResponseDTO';
import {
  WorkflowHistoryListResponseDTOSchema,
  type WorkflowHistoryListResponseDTO,
} from '../models/workflowHistoryListResponseDTO';
import {
  WorkflowProjectIssueTypeUsageDTOSchema,
  type WorkflowProjectIssueTypeUsageDTO,
} from '../models/workflowProjectIssueTypeUsageDTO';
import { WorkflowProjectUsageDTOSchema, type WorkflowProjectUsageDTO } from '../models/workflowProjectUsageDTO';
import { WorkflowSchemeUsageDTOSchema, type WorkflowSchemeUsageDTO } from '../models/workflowSchemeUsageDTO';
import { WorkflowReadResponseSchema, type WorkflowReadResponse } from '../models/workflowReadResponse';
import { WorkflowCapabilitiesSchema, type WorkflowCapabilities } from '../models/workflowCapabilities';
import { WorkflowCreateResponseSchema, type WorkflowCreateResponse } from '../models/workflowCreateResponse';
import {
  WorkflowValidationErrorListSchema,
  type WorkflowValidationErrorList,
} from '../models/workflowValidationErrorList';
import {
  DefaultWorkflowEditorResponseSchema,
  type DefaultWorkflowEditorResponse,
} from '../models/defaultWorkflowEditorResponse';
import { WorkflowPreviewResponseSchema, type WorkflowPreviewResponse } from '../models/workflowPreviewResponse';
import { WorkflowSearchResponseSchema, type WorkflowSearchResponse } from '../models/workflowSearchResponse';
import { WorkflowUpdateResponseSchema, type WorkflowUpdateResponse } from '../models/workflowUpdateResponse';
import type { ReadWorkflowFromHistory } from '../parameters/readWorkflowFromHistory';
import type { ListWorkflowHistory } from '../parameters/listWorkflowHistory';
import type { DeleteInactiveWorkflow } from '../parameters/deleteInactiveWorkflow';
import type { GetWorkflowProjectIssueTypeUsages } from '../parameters/getWorkflowProjectIssueTypeUsages';
import type { GetProjectUsagesForWorkflow } from '../parameters/getProjectUsagesForWorkflow';
import type { GetWorkflowSchemeUsagesForWorkflow } from '../parameters/getWorkflowSchemeUsagesForWorkflow';
import type { ReadWorkflows } from '../parameters/readWorkflows';
import type { WorkflowCapabilities as WorkflowCapabilitiesParameters } from '../parameters/workflowCapabilities';
import type { CopyWorkflow } from '../parameters/copyWorkflow';
import type { CreateWorkflows } from '../parameters/createWorkflows';
import type { ValidateCreateWorkflows } from '../parameters/validateCreateWorkflows';
import type { ReadWorkflowPreviews } from '../parameters/readWorkflowPreviews';
import type { SearchWorkflows } from '../parameters/searchWorkflows';
import type { UpdateWorkflows } from '../parameters/updateWorkflows';
import type { ValidateUpdateWorkflows } from '../parameters/validateUpdateWorkflows';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a workflow and related statuses for a specified workflow id and version number.
 *
 * **Note:** Stored workflow data expires after 365 days.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ global permission to access all, including project-scoped, workflows
 * - At least one of the _Administer projects_ and _View (read-only) workflow_ project permissions to access
 *   project-scoped workflows
 */
export async function readWorkflowFromHistory(
  client: Client,
  parameters: ReadWorkflowFromHistory,
  options?: RequestOptions,
): Promise<WorkflowHistoryReadResponseDTO> {
  const config: SendRequestOptions<WorkflowHistoryReadResponseDTO> = {
    url: '/rest/api/3/workflow/history',
    method: 'POST',
    body: {
      version: parameters.version,
      workflowId: parameters.workflowId,
    },
    schema: WorkflowHistoryReadResponseDTOSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a list of workflow history entries for a specified workflow id.
 *
 * **Note:** Stored workflow data expires after 365 days.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ global permission to access all, including project-scoped, workflows
 * - At least one of the _Administer projects_ and _View (read-only) workflow_ project permissions to access
 *   project-scoped workflows
 */
export function listWorkflowHistory(
  client: Client,
  parameters: ListWorkflowHistory,
  options?: RequestOptions,
): PageRequest<WorkflowHistoryListResponseDTO, 'entries'> {
  return requestPages({
    method: 'listWorkflowHistory',
    initial: parameters,
    key: 'entries',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorkflowHistoryListResponseDTO> = {
        url: '/rest/api/3/workflow/history/list',
        method: 'POST',
        searchParams: {
          expand: parameters.expand,
        },
        body: {
          workflowId: parameters.workflowId,
        },
        schema: WorkflowHistoryListResponseDTOSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Deletes a workflow.
 *
 * The workflow cannot be deleted if it is:
 *
 * - An active workflow.
 * - A system workflow.
 * - Associated with any workflow scheme.
 * - Associated with any draft workflow scheme.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 */
export async function deleteInactiveWorkflow(
  client: Client,
  parameters: DeleteInactiveWorkflow,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/workflow/${parameters.entityId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns a page of issue types using a given workflow within a project. */
export function getWorkflowProjectIssueTypeUsages(
  client: Client,
  parameters: GetWorkflowProjectIssueTypeUsages,
  options?: RequestOptions,
): PageRequest<WorkflowProjectIssueTypeUsageDTO, 'issueTypes.values'> {
  return requestPages({
    method: 'getWorkflowProjectIssueTypeUsages',
    initial: parameters,
    key: 'issueTypes.values',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorkflowProjectIssueTypeUsageDTO> = {
        url: `/rest/api/3/workflow/${parameters.workflowId}/project/${parameters.projectId}/issueTypeUsages`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
        },
        schema: WorkflowProjectIssueTypeUsageDTOSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns a page of projects using a given workflow. */
export function getProjectUsagesForWorkflow(
  client: Client,
  parameters: GetProjectUsagesForWorkflow,
  options?: RequestOptions,
): PageRequest<WorkflowProjectUsageDTO, 'projects.values'> {
  return requestPages({
    method: 'getProjectUsagesForWorkflow',
    initial: parameters,
    key: 'projects.values',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorkflowProjectUsageDTO> = {
        url: `/rest/api/3/workflow/${parameters.workflowId}/projectUsages`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
        },
        schema: WorkflowProjectUsageDTOSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns a page of workflow schemes using a given workflow. */
export function getWorkflowSchemeUsagesForWorkflow(
  client: Client,
  parameters: GetWorkflowSchemeUsagesForWorkflow,
  options?: RequestOptions,
): PageRequest<WorkflowSchemeUsageDTO, 'workflowSchemes.values'> {
  return requestPages({
    method: 'getWorkflowSchemeUsagesForWorkflow',
    initial: parameters,
    key: 'workflowSchemes.values',
    strategy: 'nextPageToken',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorkflowSchemeUsageDTO> = {
        url: `/rest/api/3/workflow/${parameters.workflowId}/workflowSchemes`,
        method: 'GET',
        searchParams: {
          nextPageToken: parameters.nextPageToken,
          maxResults: parameters.maxResults,
        },
        schema: WorkflowSchemeUsageDTOSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns a list of workflows and related statuses by providing workflow names, workflow IDs, or project and issue
 * types.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ global permission to access all, including project-scoped, workflows
 * - At least one of the _Administer projects_ and _View (read-only) workflow_ project permissions to access
 *   project-scoped workflows
 */
export async function readWorkflows(
  client: Client,
  parameters: ReadWorkflows,
  options?: RequestOptions,
): Promise<WorkflowReadResponse> {
  const config: SendRequestOptions<WorkflowReadResponse> = {
    url: '/rest/api/3/workflows',
    method: 'POST',
    body: {
      projectAndIssueTypes: parameters.projectAndIssueTypes,
      workflowIds: parameters.workflowIds,
      workflowNames: parameters.workflowNames,
    },
    schema: WorkflowReadResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get the list of workflow capabilities for a specific workflow using either the workflow ID, or the project and issue
 * type ID pair. The response includes the scope of the workflow, defined as global/project-based, and a list of project
 * types that the workflow is scoped to. It also includes all rules organised into their broad categories (conditions,
 * validators, actions, triggers, screens) as well as the source location (Atlassian-provided, Connect, Forge).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ project permission to access all, including global-scoped, workflows
 * - _Administer projects_ project permissions to access project-scoped workflows
 *
 * The current list of Atlassian-provided rules:
 *
 * #### Validators
 *
 * A validator rule that checks if a user has the required permissions to execute the transition in the workflow.
 *
 * ##### Permission validator
 *
 * A validator rule that checks if a user has the required permissions to execute the transition in the workflow.
 *
 *     {
 *       "ruleKey": "system:check-permission-validator",
 *       "parameters": {
 *         "permissionKey": "ADMINISTER_PROJECTS"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `permissionKey` The permission required to perform the transition. Allowed values: [built-in Jira
 *   permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#built-in-permissions).
 *
 * ##### Parent or child blocking validator
 *
 * A validator to block the child issue's transition depending on the parent issue's status.
 *
 *     {
 *        "ruleKey" : "system:parent-or-child-blocking-validator"
 *        "parameters" : {
 *          "blocker" : "PARENT"
 *          "statusIds" : "1,2,3"
 *        }
 *      }
 *
 * Parameters:
 *
 * - `blocker` currently only supports `PARENT`.
 * - `statusIds` a comma-separated list of status IDs.
 *
 * ##### Previous status validator
 *
 * A validator that checks if an issue has transitioned through specified previous status(es) before allowing the
 * current transition to occur.
 *
 *     {
 *       "ruleKey": "system:previous-status-validator",
 *       "parameters": {
 *         "previousStatusIds": "10014",
 *         "mostRecentStatusOnly": "true"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `previousStatusIds` a comma-separated list of status IDs, currently only support one ID.
 * - `mostRecentStatusOnly` when `true` only considers the most recent status for the condition evaluation. Allowed
 *   values: `true`, `false`.
 *
 * ##### Validate a field value
 *
 * A validation that ensures a specific field's value meets the defined criteria before allowing an issue to transition
 * in the workflow.
 *
 * Depending on the rule type, the result will vary:
 *
 * ###### Field required
 *
 *     {
 *       "ruleKey": "system:validate-field-value",
 *       "parameters": {
 *         "ruleType": "fieldRequired",
 *         "fieldsRequired": "assignee",
 *         "ignoreContext": "true",
 *         "errorMessage": "An assignee must be set!"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `fieldsRequired` the ID of the field that is required. For a custom field, it would look like `customfield_123`.
 * - `ignoreContext` controls the impact of context settings on field validation. When set to `true`, the validator
 *   doesn't check a required field if its context isn't configured for the current issue. When set to `false`, the
 *   validator requires a field even if its context is invalid. Allowed values: `true`, `false`.
 * - `errorMessage` is the error message to display if the user does not provide a value during the transition. A default
 *   error message will be shown if you don't provide one (Optional).
 *
 * ###### Field changed
 *
 *     {
 *       "ruleKey": "system:validate-field-value",
 *       "parameters": {
 *         "ruleType": "fieldChanged",
 *         "groupsExemptFromValidation": "6862ac20-8672-4f68-896d-4854f5efb79e",
 *         "fieldKey": "versions",
 *         "errorMessage": "Affect versions must be modified before transition"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `groupsExemptFromValidation` a comma-separated list of group IDs to be exempt from the validation.
 * - `fieldKey` the ID of the field that has changed. For a custom field, it would look like `customfield_123`.
 * - `errorMessage` the error message to display if the user does not provide a value during the transition. A default
 *   error message will be shown if you don't provide one (Optional).
 *
 * ###### Field has a single value
 *
 *     {
 *       "ruleKey": "system:validate-field-value",
 *       "parameters": {
 *         "ruleType": "fieldHasSingleValue",
 *         "fieldKey": "created",
 *         "excludeSubtasks": "true"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `fieldKey` the ID of the field to validate. For a custom field, it would look like `customfield_123`.
 * - `excludeSubtasks` Option to exclude values copied from sub-tasks. Allowed values: `true`, `false`.
 *
 * ###### Field matches regular expression
 *
 *     {
 *       "ruleKey": "system:validate-field-value",
 *       "parameters": {
 *         "ruleType": "fieldMatchesRegularExpression",
 *         "regexp": "[0-9]{4}",
 *         "fieldKey": "description",
 *         "errorMessage": "Description must contain a 4-digit year"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `regexp` the regular expression used to validate the field's content.
 * - `fieldKey` the ID of the field to validate. For a custom field, it would look like `customfield_123`.
 * - `errorMessage` the error message to display if the field value does not match the regular expression. A default error
 *   message will be shown if you don't provide one (Optional).
 *
 * ###### Date field comparison
 *
 *     {
 *       "ruleKey": "system:validate-field-value",
 *       "parameters": {
 *         "ruleType": "dateFieldComparison",
 *         "date1FieldKey": "duedate",
 *         "date2FieldKey": "customfield_10054",
 *         "includeTime": "true",
 *         "conditionSelected": ">="
 *       }
 *     }
 *
 * Parameters:
 *
 * - `date1FieldKey` the ID of the first field to compare. For a custom field, it would look like `customfield_123`.
 * - `date2FieldKey` the ID of the second field to compare. For a custom field, it would look like `customfield_123`.
 * - `includeTime` if `true`, compares both date and time. Allowed values: `true`, `false`.
 * - `conditionSelected` the condition to compare with. Allowed values: `>`, `>=`, `=`, `<=`, `<`, `!=`.
 *
 * ###### Date range comparison
 *
 *     {
 *       "ruleKey": "system:validate-field-value",
 *       "parameters": {
 *         "ruleType": "windowDateComparison",
 *         "date1FieldKey": "customfield_10009",
 *         "date2FieldKey": "customfield_10054",
 *         "numberOfDays": "3"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `date1FieldKey` the ID of the first field to compare. For a custom field, it would look like `customfield_123`.
 * - `date2FieldKey` the ID of the second field to compare. For a custom field, it would look like `customfield_123`.
 * - `numberOfDays` maximum number of days past the reference date (`date2FieldKey`) to pass validation.
 *
 * This rule is composed by aggregating the following legacy rules:
 *
 * - FieldRequiredValidator
 * - FieldChangedValidator
 * - FieldHasSingleValueValidator
 * - RegexpFieldValidator
 * - DateFieldValidator
 * - WindowsDateValidator
 *
 * ##### Pro forma: Forms attached validator
 *
 * Validates that one or more forms are attached to the issue.
 *
 *     {
 *        "ruleKey" : "system:proforma-forms-attached"
 *        "parameters" : {}
 *      }
 *
 * ##### Proforma: Forms submitted validator
 *
 * Validates that all forms attached to the issue have been submitted.
 *
 *     {
 *        "ruleKey" : "system:proforma-forms-submitted"
 *        "parameters" : {}
 *      }
 *
 * #### Conditions
 *
 * Conditions enable workflow rules that govern whether a transition can execute.
 *
 * ##### Check field value
 *
 * A condition rule evaluates as true if a specific field's value meets the defined criteria. This rule ensures that an
 * issue can only transition to the next step in the workflow if the field's value matches the desired condition.
 *
 *     {
 *       "ruleKey": "system:check-field-value",
 *       "parameters": {
 *         "fieldId": "description",
 *         "fieldValue": "[\"Done\"]",
 *         "comparator": "=",
 *         "comparisonType": "STRING"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `fieldId` The ID of the field to check the value of. For non-system fields, it will look like `customfield_123`.
 *   Note: `fieldId` is used interchangeably with the idea of `fieldKey` here, they refer to the same field.
 * - `fieldValue` the list of values to check against the field’s value.
 * - `comparator` The comparison logic. Allowed values: `>`, `>=`, `=`, `<=`, `<`, `!=`.
 * - `comparisonType` The type of data being compared. Allowed values: `STRING`, `NUMBER`, `DATE`, `DATE_WITHOUT_TIME`,
 *   `OPTIONID`.
 *
 * ##### Restrict issue transition
 *
 * This rule ensures that issue transitions are restricted based on user accounts, roles, group memberships, and
 * permissions, maintaining control over who can transition an issue. This condition evaluates as `true` if any of the
 * following criteria is met.
 *
 *     {
 *       "ruleKey": "system:restrict-issue-transition",
 *       "parameters": {
 *         "accountIds": "allow-reporter,5e68ac137d64450d01a77fa0",
 *         "roleIds": "10002,10004",
 *         "groupIds": "703ff44a-7dc8-4f4b-9aa6-a65bf3574fa4",
 *         "permissionKeys": "ADMINISTER_PROJECTS",
 *         "groupCustomFields": "customfield_10028",
 *         "allowUserCustomFields": "customfield_10072,customfield_10144,customfield_10007",
 *         "denyUserCustomFields": "customfield_10107"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `accountIds` a comma-separated list of the user account IDs. It also allows generic values like: `allow-assignee`,
 *   `allow-reporter`, and `accountIds` Note: This is only supported in team-managed projects
 * - `roleIds` a comma-separated list of role IDs.
 * - `groupIds` a comma-separated list of group IDs.
 * - `permissionKeys` a comma-separated list of permission keys. Allowed values: [built-in Jira
 *   permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#built-in-permissions).
 * - `groupCustomFields` a comma-separated list of group custom field IDs.
 * - `allowUserCustomFields` a comma-separated list of user custom field IDs to allow for issue transition.
 * - `denyUserCustomFields` a comma-separated list of user custom field IDs to deny for issue transition.
 *
 * This rule is composed by aggregating the following legacy rules:
 *
 * - AllowOnlyAssignee
 * - AllowOnlyReporter
 * - InAnyProjectRoleCondition
 * - InProjectRoleCondition
 * - UserInAnyGroupCondition
 * - UserInGroupCondition
 * - PermissionCondtion
 * - InGroupCFCondition
 * - UserIsInCustomFieldCondition
 *
 * ##### Previous status condition
 *
 * A condition that evaluates based on an issue's previous status(es) and specific criteria.
 *
 *     {
 *        "ruleKey" : "system:previous-status-condition"
 *        "parameters" : {
 *          "previousStatusIds" : "10004",
 *          "not": "true",
 *          "mostRecentStatusOnly" : "true",
 *          "includeCurrentStatus": "true",
 *          "ignoreLoopTransitions": "true"
 *        }
 *      }
 *
 * Parameters:
 *
 * - `previousStatusIds` a comma-separated list of status IDs, current only support one ID.
 * - `not` indicates if the condition should be reversed. When `true` it checks that the issue has not been in the
 *   selected statuses. Allowed values: `true`, `false`.
 * - `mostRecentStatusOnly` when true only considers the most recent status for the condition evaluation. Allowed values:
 *   `true`, `false`.
 * - `includeCurrentStatus` includes the current status when evaluating if the issue has been through the selected
 *   statuses. Allowed values: `true`, `false`.
 * - `ignoreLoopTransitions` ignore loop transitions. Allowed values: `true`, `false`.
 *
 * ##### Parent or child blocking condition
 *
 * A condition to block the parent’s issue transition depending on the child’s issue status.
 *
 *     {
 *        "ruleKey" : "system:parent-or-child-blocking-condition"
 *        "parameters" : {
 *          "blocker" : "CHILD",
 *          "statusIds" : "1,2,3"
 *        }
 *      }
 *
 * Parameters:
 *
 * - `blocker` currently only supports `CHILD`.
 * - `statusIds` a comma-separated list of status IDs.
 *
 * ##### Separation of duties
 *
 * A condition preventing the user from performing, if the user has already performed a transition on the issue.
 *
 *     {
 *       "ruleKey": "system:separation-of-duties",
 *       "parameters": {
 *         "fromStatusId": "10161",
 *         "toStatusId": "10160"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `fromStatusId` represents the status ID from which the issue is transitioning. It ensures that the user performing
 *   the current transition has not performed any actions when the issue was in the specified status.
 * - `toStatusId` represents the status ID to which the issue is transitioning. It ensures that the user performing the
 *   current transition is not the same user who has previously transitioned the issue.
 *
 * ##### Restrict transitions
 *
 * A condition preventing all users from transitioning the issue can also optionally include APIs as well.
 *
 *     {
 *       "ruleKey": "system:restrict-from-all-users",
 *       "parameters": {
 *         "restrictMode": "users"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `restrictMode` restricts the issue transition including/excluding APIs. Allowed values: `"users"`, `"usersAndAPI"`.
 *
 * ##### Jira Service Management block until approved
 *
 * Block an issue transition until approval. Note: This is only supported in team-managed projects.
 *
 *     {
 *        "ruleKey": "system:jsd-approvals-block-until-approved",
 *        "parameters": {
 *          "approvalConfigurationJson": "{"statusExternalUuid...}"
 *        }
 *      }
 *
 * Parameters:
 *
 * - `approvalConfigurationJson` a stringified JSON holding the Jira Service Management approval configuration.
 *
 * ##### Jira Service Management block until rejected
 *
 * Block an issue transition until rejected. Note: This is only supported in team-managed projects.
 *
 *     {
 *        "ruleKey": "system:jsd-approvals-block-until-rejected",
 *        "parameters": {
 *          "approvalConfigurationJson": "{"statusExternalUuid...}"
 *        }
 *      }
 *
 * Parameters:
 *
 * - `approvalConfigurationJson` a stringified JSON holding the Jira Service Management approval configuration.
 *
 * ##### Block in progress approval
 *
 * Condition to block issue transition if there is pending approval. Note: This is only supported in company-managed
 * projects.
 *
 *     {
 *       "ruleKey": "system:block-in-progress-approval",
 *       "parameters": {}
 *     }
 *
 * #### Post functions
 *
 * Post functions carry out any additional processing required after a workflow transition is executed.
 *
 * ##### Change assignee
 *
 * A post function rule that changes the assignee of an issue after a transition.
 *
 *     {
 *       "ruleKey": "system:change-assignee",
 *       "parameters": {
 *         "type": "to-selected-user",
 *         "accountId": "example-account-id"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `type` the parameter used to determine the new assignee. Allowed values: `to-selected-user`, `to-unassigned`,
 *   `to-current-user`, `to-current-user`, `to-default-user`, `to-default-user`
 * - `accountId` the account ID of the user to assign the issue to. This parameter is required only when the type is
 *   `"to-selected-user"`.
 *
 * ##### Copy field value
 *
 * A post function that automates the process of copying values between fields during a specific transition, ensuring
 * data consistency and reducing manual effort.
 *
 *     {
 *       "ruleKey": "system:copy-value-from-other-field",
 *       "parameters": {
 *         "sourceFieldKey": "description",
 *         "targetFieldKey": "components",
 *         "issueSource": "SAME"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `sourceFieldKey` the field key to copy from. For a custom field, it would look like `customfield_123`
 * - `targetFieldKey` the field key to copy to. For a custom field, it would look like `customfield_123`
 * - `issueSource` `SAME` or `PARENT`. Defaults to `SAME` if no value is provided.
 *
 * ##### Update field
 *
 * A post function that updates or appends a specific field with the given value.
 *
 *     {
 *       "ruleKey": "system:update-field",
 *       "parameters": {
 *         "field": "customfield_10056",
 *         "value": "asdf",
 *         "mode": "append"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `field` the ID of the field to update. For a custom field, it would look like `customfield_123`
 * - `value` the value to update the field with.
 * - `mode` `append` or `replace`. Determines if a value will be appended to the current value, or if the current value
 *   will be replaced.
 *
 * ##### Trigger webhook
 *
 * A post function that automatically triggers a predefined webhook when a transition occurs in the workflow.
 *
 *     {
 *       "ruleKey": "system:trigger-webhook",
 *       "parameters": {
 *         "webhookId": "1"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `webhookId` the ID of the webhook.
 *
 * ##### Trigger agent
 *
 * A post function that triggers a Jira AI agent for the issue after the transition runs, using the configured agent and
 * an optional prompt. The agent run is asynchronous: it is scheduled after the transition finishes and does not block
 * the transition.
 *
 *     {
 *       "ruleKey": "system:trigger-agent",
 *       "parameters": {
 *         "agentId": "712020:3c6d3f05-331a-4488-932e-37c34b704720",
 *         "promptValue": ""
 *       }
 *     }
 *
 * Parameters:
 *
 * - `agentId` the identifier of the agent to trigger (the Atlassian account ID of the agent).
 * - `promptValue` optional text passed to the agent as a user prompt after the transition runs; use an empty string if no
 *   extra prompt is needed.
 *
 * #### Screen
 *
 * ##### Remind people to update fields
 *
 * A screen rule that prompts users to update a specific field when they interact with an issue screen during a
 * transition. This rule is useful for ensuring that users provide or modify necessary information before moving an
 * issue to the next step in the workflow.
 *
 *     {
 *       "ruleKey": "system:remind-people-to-update-fields",
 *       "params": {
 *         "remindingFieldIds": "assignee,customfield_10025",
 *         "remindingMessage": "The message",
 *         "remindingAlwaysAsk": "true"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `remindingFieldIds` a comma-separated list of field IDs. Note: `fieldId` is used interchangeably with the idea of
 *   `fieldKey` here, they refer to the same field.
 * - `remindingMessage` the message to display when prompting the users to update the fields.
 * - `remindingAlwaysAsk` always remind to update fields. Allowed values: `true`, `false`.
 *
 * ##### Shared transition screen
 *
 * A common screen that is shared between transitions in a workflow.
 *
 *     {
 *       "ruleKey": "system:transition-screen",
 *       "params": {
 *         "screenId": "3"
 *       }
 *     }
 *
 * Parameters:
 *
 * - `screenId` the ID of the screen.
 *
 * #### Connect & Forge
 *
 * ##### Connect rules
 *
 * Validator/Condition/Post function for Connect app.
 *
 *     {
 *       "ruleKey": "connect:expression-validator",
 *       "parameters": {
 *         "appKey": "com.atlassian.app",
 *         "config": "",
 *         "id": "90ce590f-e90c-4cd3-8281-165ce41f2ac3",
 *         "disabled": "false",
 *         "tag": ""
 *       }
 *     }
 *
 * Parameters:
 *
 * - `ruleKey` Validator: `connect:expression-validator`, Condition: `connect:expression-condition`, and Post function:
 *   `connect:remote-workflow-function`
 * - `appKey` the reference to the Connect app
 * - `config` a JSON payload string describing the configuration
 * - `id` the ID of the rule
 * - `disabled` determine if the Connect app is disabled. Allowed values: `true`, `false`.
 * - `tag` additional tags for the Connect app
 *
 * ##### Forge rules
 *
 * Validator/Condition/Post function for Forge app.
 *
 *     {
 *        "ruleKey": "forge:expression-validator",
 *        "parameters": {
 *          "key": "ari:cloud:ecosystem::extension/{appId}/{environmentId}/static/{moduleKey}",
 *          "config": "{"searchString":"workflow validator"}",
 *          "id": "a865ddf6-bb3f-4a7b-9540-c2f8b3f9f6c2",
 *          "disabled": "false",
 *          "tag": ""
 *        }
 *      }
 *
 * Parameters:
 *
 * - `ruleKey` Validator: `forge:expression-validator`, Condition: `forge:expression-condition`, and Post function:
 *   `forge:workflow-post-function`
 * - `key` the identifier for the Forge app
 * - `config` the persistent stringified JSON configuration for the Forge rule
 * - `id` the ID of the Forge rule
 * - `disabled` determine if the Forge app is disabled. Allowed values: `true`, `false`.
 * - `tag` additional tags for the Forge app
 */
export async function workflowCapabilities(
  client: Client,
  parameters?: WorkflowCapabilitiesParameters,
  options?: RequestOptions,
): Promise<WorkflowCapabilities> {
  const config: SendRequestOptions<WorkflowCapabilities> = {
    url: '/rest/api/3/workflows/capabilities',
    method: 'GET',
    searchParams: {
      workflowId: parameters?.workflowId,
      projectId: parameters?.projectId,
      issueTypeId: parameters?.issueTypeId,
    },
    schema: WorkflowCapabilitiesSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Copies an existing workflow, and the statuses it uses, into a new workflow with the given name. The copy is created
 * in the same scope as the workflow it is copied from. If no description is provided, the copy is created with an empty
 * description.
 *
 * Copying a workflow requires permission both to read the workflow being copied and to create the copy, which is
 * created in the same scope as its source.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ global permission to copy all, including project-scoped, workflows
 * - To copy a project-scoped workflow, either the _Edit workflows_ project permission, or both the _View (read-only)
 *   workflow_ and _Administer projects_ project permissions
 */
export async function copyWorkflow(
  client: Client,
  parameters: CopyWorkflow,
  options?: RequestOptions,
): Promise<WorkflowCreateResponse> {
  const config: SendRequestOptions<WorkflowCreateResponse> = {
    url: '/rest/api/3/workflows/copy',
    method: 'POST',
    body: {
      description: parameters.description,
      workflowId: parameters.workflowId,
      workflowName: parameters.workflowName,
    },
    schema: WorkflowCreateResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Create workflows and related statuses.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ project permission to create all, including global-scoped, workflows
 * - _Administer projects_ project permissions to create project-scoped workflows
 */
export async function createWorkflows(
  client: Client,
  parameters: CreateWorkflows,
  options?: RequestOptions,
): Promise<WorkflowCreateResponse> {
  const config: SendRequestOptions<WorkflowCreateResponse> = {
    url: '/rest/api/3/workflows/create',
    method: 'POST',
    body: {
      scope: parameters.scope,
      statuses: parameters.statuses,
      workflows: parameters.workflows,
    },
    schema: WorkflowCreateResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Validate the payload for bulk create workflows.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ project permission to create all, including global-scoped, workflows
 * - _Administer projects_ project permissions to create project-scoped workflows
 */
export async function validateCreateWorkflows(
  client: Client,
  parameters: ValidateCreateWorkflows,
  options?: RequestOptions,
): Promise<WorkflowValidationErrorList> {
  const config: SendRequestOptions<WorkflowValidationErrorList> = {
    url: '/rest/api/3/workflows/create/validation',
    method: 'POST',
    body: {
      payload: parameters.payload,
      validationOptions: parameters.validationOptions,
    },
    schema: WorkflowValidationErrorListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get the user's default workflow editor. The legacy workflow editor has been removed, so this always returns `NEW`.
 *
 * @deprecated The legacy workflow editor has been removed. This always returns NEW.
 */
export async function getDefaultEditor(
  client: Client,
  options?: RequestOptions,
): Promise<DefaultWorkflowEditorResponse> {
  const config: SendRequestOptions<DefaultWorkflowEditorResponse> = {
    url: '/rest/api/3/workflows/defaultEditor',
    method: 'GET',
    schema: DefaultWorkflowEditorResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a requested workflow within a given project. The response provides a read-only preview of the workflow,
 * omitting full configuration details.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - At least one of the _Administer projects_ and _View (read-only) workflow_ project permissions
 */
export async function readWorkflowPreviews(
  client: Client,
  parameters: ReadWorkflowPreviews,
  options?: RequestOptions,
): Promise<WorkflowPreviewResponse> {
  const config: SendRequestOptions<WorkflowPreviewResponse> = {
    url: '/rest/api/3/workflows/preview',
    method: 'POST',
    body: {
      issueTypeIds: parameters.issueTypeIds,
      projectId: parameters.projectId,
      workflowIds: parameters.workflowIds,
      workflowNames: parameters.workflowNames,
    },
    schema: WorkflowPreviewResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of global
 * and project workflows. If workflow names are specified in the query string, details of those workflows are returned.
 * Otherwise, all workflows are returned.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ global permission to access all, including project-scoped, workflows
 * - At least one of the _Administer projects_ and _View (read-only) workflow_ project permissions to access
 *   project-scoped workflows
 */
export function searchWorkflows(
  client: Client,
  parameters?: SearchWorkflows,
  options?: RequestOptions,
): PageRequest<WorkflowSearchResponse, 'values'> {
  return requestPages({
    method: 'searchWorkflows',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WorkflowSearchResponse> = {
        url: '/rest/api/3/workflows/search',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          expand: parameters?.expand,
          queryString: parameters?.queryString,
          orderBy: parameters?.orderBy,
          scope: parameters?.scope,
          isActive: parameters?.isActive,
          projectId: parameters?.projectId,
        },
        schema: WorkflowSearchResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Update workflows and related statuses.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ project permission to create all, including global-scoped, workflows
 * - _Administer projects_ project permissions to create project-scoped workflows
 */
export async function updateWorkflows(
  client: Client,
  parameters: UpdateWorkflows,
  options?: RequestOptions,
): Promise<WorkflowUpdateResponse> {
  const config: SendRequestOptions<WorkflowUpdateResponse> = {
    url: '/rest/api/3/workflows/update',
    method: 'POST',
    body: {
      statuses: parameters.statuses,
      workflows: parameters.workflows,
    },
    schema: WorkflowUpdateResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Validate the payload for bulk update workflows.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Administer Jira_ project permission to create all, including global-scoped, workflows
 * - _Administer projects_ project permissions to create project-scoped workflows
 */
export async function validateUpdateWorkflows(
  client: Client,
  parameters: ValidateUpdateWorkflows,
  options?: RequestOptions,
): Promise<WorkflowValidationErrorList> {
  const config: SendRequestOptions<WorkflowValidationErrorList> = {
    url: '/rest/api/3/workflows/update/validation',
    method: 'POST',
    body: {
      payload: parameters.payload,
      validationOptions: parameters.validationOptions,
    },
    schema: WorkflowValidationErrorListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

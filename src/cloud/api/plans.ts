import { type PageRequest, requestPages } from '#/core/pageRequest';
import {
  PageWithCursorGetPlanResponseForPageSchema,
  type PageWithCursorGetPlanResponseForPage,
} from '../models/pageWithCursorGetPlanResponseForPage';
import { GetPlanResponseSchema, type GetPlanResponse } from '../models/getPlanResponse';
import type { GetPlans } from '../parameters/getPlans';
import type { CreatePlan } from '../parameters/createPlan';
import type { GetPlan } from '../parameters/getPlan';
import type { UpdatePlan } from '../parameters/updatePlan';
import type { ArchivePlan } from '../parameters/archivePlan';
import type { DuplicatePlan } from '../parameters/duplicatePlan';
import type { TrashPlan } from '../parameters/trashPlan';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of plans.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getPlans(
  client: Client,
  parameters?: GetPlans,
  options?: RequestOptions,
): PageRequest<PageWithCursorGetPlanResponseForPage, 'values'> {
  return requestPages({
    method: 'getPlans',
    initial: parameters,
    key: 'values',
    strategy: 'cursor',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageWithCursorGetPlanResponseForPage> = {
        url: '/rest/api/3/plans/plan',
        method: 'GET',
        searchParams: {
          includeTrashed: parameters?.includeTrashed,
          includeArchived: parameters?.includeArchived,
          cursor: parameters?.cursor,
          maxResults: parameters?.maxResults,
        },
        schema: PageWithCursorGetPlanResponseForPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates a plan.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function createPlan(client: Client, parameters: CreatePlan, options?: RequestOptions): Promise<number> {
  const config: SendRequestOptions<number> = {
    url: '/rest/api/3/plans/plan',
    method: 'POST',
    searchParams: {
      useGroupId: parameters.useGroupId,
    },
    body: {
      crossProjectReleases: parameters.crossProjectReleases,
      customFields: parameters.customFields,
      exclusionRules: parameters.exclusionRules,
      issueSources: parameters.issueSources,
      leadAccountId: parameters.leadAccountId,
      name: parameters.name,
      permissions: parameters.permissions,
      scheduling: parameters.scheduling,
    },
    schema: z.number(),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a plan.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getPlan(client: Client, parameters: GetPlan, options?: RequestOptions): Promise<GetPlanResponse> {
  const config: SendRequestOptions<GetPlanResponse> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}`,
    method: 'GET',
    searchParams: {
      useGroupId: parameters.useGroupId,
    },
    schema: GetPlanResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates any of the following details of a plan using [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902).
 *
 * - Name
 * - LeadAccountId
 * - Scheduling
 *
 *   - Estimation with StoryPoints, Days or Hours as possible values
 *   - StartDate
 *
 *       - Type with DueDate, TargetStartDate, TargetEndDate or DateCustomField as possible values
 *       - DateCustomFieldId
 *   - EndDate
 *
 *       - Type with DueDate, TargetStartDate, TargetEndDate or DateCustomField as possible values
 *       - DateCustomFieldId
 *   - InferredDates with None, SprintDates or ReleaseDates as possible values
 *   - Dependencies with Sequential or Concurrent as possible values
 * - IssueSources
 *
 *   - Type with Board, Project or Filter as possible values
 *   - Value
 * - ExclusionRules
 *
 *   - NumberOfDaysToShowCompletedIssues
 *   - IssueIds
 *   - WorkStatusIds
 *   - WorkStatusCategoryIds
 *   - IssueTypeIds
 *   - ReleaseIds
 * - CrossProjectReleases
 *
 *   - Name
 *   - ReleaseIds
 * - CustomFields
 *
 *   - CustomFieldId
 *   - Filter
 * - Permissions
 *
 *   - Type with View or Edit as possible values
 *   - Holder
 *
 *       - Type with Group or AccountId as possible values
 *       - Value
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * _Note that "add" operations do not respect array indexes in target locations. Call the "Get plan" endpoint to find
 * out the order of array elements._
 *
 * @experimental
 */
export async function updatePlan(client: Client, parameters: UpdatePlan, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}`,
    method: 'PUT',
    searchParams: {
      useGroupId: parameters.useGroupId,
    },
    body: parameters.body,
    contentType: 'application/json-patch+json',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Archives a plan.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function archivePlan(client: Client, parameters: ArchivePlan, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/archive`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Duplicates a plan.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function duplicatePlan(
  client: Client,
  parameters: DuplicatePlan,
  options?: RequestOptions,
): Promise<number> {
  const config: SendRequestOptions<number> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/duplicate`,
    method: 'POST',
    body: {
      name: parameters.name,
    },
    schema: z.number(),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Moves a plan to trash.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function trashPlan(client: Client, parameters: TrashPlan, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/trash`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

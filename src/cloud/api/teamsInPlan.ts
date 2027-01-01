import { type PageRequest, requestPages } from '#/core/pageRequest';
import {
  PageWithCursorGetTeamResponseForPageSchema,
  type PageWithCursorGetTeamResponseForPage,
} from '../models/pageWithCursorGetTeamResponseForPage';
import { GetAtlassianTeamResponseSchema, type GetAtlassianTeamResponse } from '../models/getAtlassianTeamResponse';
import { GetPlanOnlyTeamResponseSchema, type GetPlanOnlyTeamResponse } from '../models/getPlanOnlyTeamResponse';
import type { GetTeams } from '../parameters/getTeams';
import type { AddAtlassianTeam } from '../parameters/addAtlassianTeam';
import type { GetAtlassianTeam } from '../parameters/getAtlassianTeam';
import type { UpdateAtlassianTeam } from '../parameters/updateAtlassianTeam';
import type { RemoveAtlassianTeam } from '../parameters/removeAtlassianTeam';
import type { CreatePlanOnlyTeam } from '../parameters/createPlanOnlyTeam';
import type { GetPlanOnlyTeam } from '../parameters/getPlanOnlyTeam';
import type { UpdatePlanOnlyTeam } from '../parameters/updatePlanOnlyTeam';
import type { DeletePlanOnlyTeam } from '../parameters/deletePlanOnlyTeam';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of plan-only
 * and Atlassian teams in a plan.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export function getTeams(
  client: Client,
  parameters: GetTeams,
  options?: RequestOptions,
): PageRequest<PageWithCursorGetTeamResponseForPage, 'values'> {
  return requestPages({
    method: 'getTeams',
    initial: parameters,
    key: 'values',
    strategy: 'cursor',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageWithCursorGetTeamResponseForPage> = {
        url: `/rest/api/3/plans/plan/${parameters.planId}/team`,
        method: 'GET',
        searchParams: {
          cursor: parameters.cursor,
          maxResults: parameters.maxResults,
        },
        schema: PageWithCursorGetTeamResponseForPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Adds an existing Atlassian team to a plan and configures their plannning settings.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function addAtlassianTeam(
  client: Client,
  parameters: AddAtlassianTeam,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/atlassian`,
    method: 'POST',
    body: {
      capacity: parameters.capacity,
      id: parameters.id,
      issueSourceId: parameters.issueSourceId,
      planningStyle: parameters.planningStyle,
      sprintLength: parameters.sprintLength,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns planning settings for an Atlassian team in a plan.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getAtlassianTeam(
  client: Client,
  parameters: GetAtlassianTeam,
  options?: RequestOptions,
): Promise<GetAtlassianTeamResponse> {
  const config: SendRequestOptions<GetAtlassianTeamResponse> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/atlassian/${parameters.atlassianTeamId}`,
    method: 'GET',
    schema: GetAtlassianTeamResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates any of the following planning settings of an Atlassian team in a plan using [JSON
 * Patch](https://datatracker.ietf.org/doc/html/rfc6902).
 *
 * - PlanningStyle
 * - IssueSourceId
 * - SprintLength
 * - Capacity
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * _Note that "add" operations do not respect array indexes in target locations. Call the "Get Atlassian team in plan"
 * endpoint to find out the order of array elements._
 *
 * @experimental
 */
export async function updateAtlassianTeam(
  client: Client,
  parameters: UpdateAtlassianTeam,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/atlassian/${parameters.atlassianTeamId}`,
    method: 'PUT',
    body: parameters.body,
    contentType: 'application/json-patch+json',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes an Atlassian team from a plan and deletes their planning settings.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function removeAtlassianTeam(
  client: Client,
  parameters: RemoveAtlassianTeam,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/atlassian/${parameters.atlassianTeamId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Creates a plan-only team and configures their planning settings.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function createPlanOnlyTeam(
  client: Client,
  parameters: CreatePlanOnlyTeam,
  options?: RequestOptions,
): Promise<number> {
  const config: SendRequestOptions<number> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/planonly`,
    method: 'POST',
    body: {
      capacity: parameters.capacity,
      issueSourceId: parameters.issueSourceId,
      memberAccountIds: parameters.memberAccountIds,
      name: parameters.name,
      planningStyle: parameters.planningStyle,
      sprintLength: parameters.sprintLength,
    },
    schema: z.number(),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns planning settings for a plan-only team.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function getPlanOnlyTeam(
  client: Client,
  parameters: GetPlanOnlyTeam,
  options?: RequestOptions,
): Promise<GetPlanOnlyTeamResponse> {
  const config: SendRequestOptions<GetPlanOnlyTeamResponse> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/planonly/${parameters.planOnlyTeamId}`,
    method: 'GET',
    schema: GetPlanOnlyTeamResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates any of the following planning settings of a plan-only team using [JSON
 * Patch](https://datatracker.ietf.org/doc/html/rfc6902).
 *
 * - Name
 * - PlanningStyle
 * - IssueSourceId
 * - SprintLength
 * - Capacity
 * - MemberAccountIds
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * _Note that "add" operations do not respect array indexes in target locations. Call the "Get plan-only team" endpoint
 * to find out the order of array elements._
 *
 * @experimental
 */
export async function updatePlanOnlyTeam(
  client: Client,
  parameters: UpdatePlanOnlyTeam,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/planonly/${parameters.planOnlyTeamId}`,
    method: 'PUT',
    body: parameters.body,
    contentType: 'application/json-patch+json',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a plan-only team and their planning settings.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 * _Administer Jira_ [global permission](https://confluence.atlassian.com/x/x4dKLg).
 *
 * @experimental
 */
export async function deletePlanOnlyTeam(
  client: Client,
  parameters: DeletePlanOnlyTeam,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/plans/plan/${parameters.planId}/team/planonly/${parameters.planOnlyTeamId}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

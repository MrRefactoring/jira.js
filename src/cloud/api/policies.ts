import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PolicySummaryResponseSchema, type PolicySummaryResponse } from '../models/policySummaryResponse';
import { StatePolicyDocumentSchema, type StatePolicyDocument } from '../models/statePolicyDocument';
import { StatePolicyRuleSchema, type StatePolicyRule } from '../models/statePolicyRule';
import {
  BulkPolicyOperationResponseSchema,
  type BulkPolicyOperationResponse,
} from '../models/bulkPolicyOperationResponse';
import type { ListPolicies } from '../parameters/listPolicies';
import type { GetPolicyState } from '../parameters/getPolicyState';
import type { SetProjectPolicies } from '../parameters/setProjectPolicies';
import type { GetProjectRules } from '../parameters/getProjectRules';
import type { ValidatePolicyApplication } from '../parameters/validatePolicyApplication';
import type { AddPolicyToProjects } from '../parameters/addPolicyToProjects';
import type { RemovePolicyFromProjects } from '../parameters/removePolicyFromProjects';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Returns a paginated summary of all known policies, including their names, descriptions, and which projects each
 * policy is assigned to.
 *
 * Omit cursor for the first page and pass the returned `nextPageCursor` for subsequent pages. The legacy `startAt` and
 * `total` fields are null because an offset and total are not available in cursor mode.
 *
 * @experimental
 */
export function listPolicies(
  client: Client,
  parameters?: ListPolicies,
  options?: RequestOptions,
): PageRequest<PolicySummaryResponse, 'values'> {
  return requestPages({
    method: 'listPolicies',
    initial: parameters,
    key: 'values',
    strategy: 'cursor',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PolicySummaryResponse> = {
        url: '/rest/api/3/policies',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
          cursor: parameters?.cursor,
        },
        schema: PolicySummaryResponseSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the policies applied to a project.
 *
 * @experimental
 */
export function getPolicyState(
  client: Client,
  parameters: GetPolicyState,
  options?: RequestOptions,
): PageRequest<StatePolicyDocument[]> {
  return requestPages({
    method: 'getPolicyState',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<StatePolicyDocument[]> = {
        url: `/rest/api/3/policies/project/${parameters.projectIdOrKey}`,
        method: 'GET',
        schema: z.array(StatePolicyDocumentSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Sets the complete set of policies on a project (full replacement).
 *
 * A project may have at most one policy assigned. Jira Admin only.
 *
 * @experimental
 */
export async function setProjectPolicies(
  client: Client,
  parameters: SetProjectPolicies,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/policies/project/${parameters.projectIdOrKey}/policies`,
    method: 'PUT',
    body: {
      policyIds: parameters.policyIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the configuration of the queried rule type IDs for a given project.
 *
 * Use this to check whether specific rules are active on a project, and if so, how they are configured.
 *
 * Only rules that are actually active on the project are returned. Rules that are not active are omitted from the
 * response.
 *
 * @experimental
 */
export function getProjectRules(
  client: Client,
  parameters: GetProjectRules,
  options?: RequestOptions,
): PageRequest<StatePolicyRule[]> {
  return requestPages({
    method: 'getProjectRules',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<StatePolicyRule[]> = {
        url: `/rest/api/3/policies/project/${parameters.projectIdOrKey}/rules`,
        method: 'GET',
        searchParams: {
          ruleTypeIds: parameters.ruleTypeIds,
        },
        schema: z.array(StatePolicyRuleSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Validates whether a set of policies can be applied to a project without actually applying them.
 *
 * Runs the compliance checks for each specified policy against the project's current configuration. This can be called
 * before applying policies to preview potential issues. Jira Admin only.
 *
 * @experimental
 */
export async function validatePolicyApplication(
  client: Client,
  parameters: ValidatePolicyApplication,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/policies/project/${parameters.projectIdOrKey}/validate`,
    method: 'POST',
    body: {
      policyIds: parameters.policyIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Adds a policy to a set of projects. Handles partial results: each project is processed independently, and failures on
 * individual projects do not prevent the operation from proceeding on the remaining projects.
 *
 * Jira Admin only. Returns 200 with the successful and failed project results if at least one project succeeds, or 409
 * if none do.
 *
 * @experimental
 */
export async function addPolicyToProjects(
  client: Client,
  parameters: AddPolicyToProjects,
  options?: RequestOptions,
): Promise<BulkPolicyOperationResponse> {
  const config: SendRequestOptions<BulkPolicyOperationResponse> = {
    url: `/rest/api/3/policies/${parameters.policyId}/apply`,
    method: 'POST',
    body: {
      projectIds: parameters.projectIds,
    },
    schema: BulkPolicyOperationResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes a policy from a set of projects. Handles partial results: each project is processed independently, and
 * failures on individual projects do not prevent the operation from proceeding on the remaining projects.
 *
 * Jira Admin only. Returns 200 with the successful and failed project results if at least one project succeeds, or 409
 * if none do.
 *
 * @experimental
 */
export async function removePolicyFromProjects(
  client: Client,
  parameters: RemovePolicyFromProjects,
  options?: RequestOptions,
): Promise<BulkPolicyOperationResponse> {
  const config: SendRequestOptions<BulkPolicyOperationResponse> = {
    url: `/rest/api/3/policies/${parameters.policyId}/remove`,
    method: 'POST',
    body: {
      projectIds: parameters.projectIds,
    },
    schema: BulkPolicyOperationResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

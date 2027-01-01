import { type PageRequest, requestPages } from '#/core/pageRequest';
import { DevelopmentStatusSummarySchema, type DevelopmentStatusSummary } from '../models/developmentStatusSummary';
import { DevelopmentStatusTargetsSchema, type DevelopmentStatusTargets } from '../models/developmentStatusTargets';
import {
  DevelopmentStatusBulkUpdateSchema,
  type DevelopmentStatusBulkUpdate,
} from '../models/developmentStatusBulkUpdate';
import { DevelopmentStatusSourceSchema, type DevelopmentStatusSource } from '../models/developmentStatusSource';
import {
  DevelopmentStatusAuthenticationSchema,
  type DevelopmentStatusAuthentication,
} from '../models/developmentStatusAuthentication';
import { DevelopmentStatusBuildAppSchema, type DevelopmentStatusBuildApp } from '../models/developmentStatusBuildApp';
import {
  DevelopmentStatusDeploymentProjectSchema,
  type DevelopmentStatusDeploymentProject,
} from '../models/developmentStatusDeploymentProject';
import {
  DevelopmentStatusDiagnosticsSchema,
  type DevelopmentStatusDiagnostics,
} from '../models/developmentStatusDiagnostics';
import { DevelopmentStatusLabsSchema, type DevelopmentStatusLabs } from '../models/developmentStatusLabs';
import { DevelopmentStatusDetailSchema, type DevelopmentStatusDetail } from '../models/developmentStatusDetail';
import type { GetIssueDevelopmentStatusSummary } from '../parameters/getIssueDevelopmentStatusSummary';
import type { GetIssueDevelopmentTargets } from '../parameters/getIssueDevelopmentTargets';
import type { RefreshIssueDevelopmentSummaries } from '../parameters/refreshIssueDevelopmentSummaries';
import type { GetStaleIssueIds } from '../parameters/getStaleIssueIds';
import type { GetBrokenProviders } from '../parameters/getBrokenProviders';
import type { GetProviderAuthenticationStatus } from '../parameters/getProviderAuthenticationStatus';
import type { GetBuildTriggerEnvironments } from '../parameters/getBuildTriggerEnvironments';
import type { UpdateLabsOptIn } from '../parameters/updateLabsOptIn';
import type { DeleteDevelopmentSummary } from '../parameters/deleteDevelopmentSummary';
import type { UpdateDevelopmentSummaryFromWebhook } from '../parameters/updateDevelopmentSummaryFromWebhook';
import type { GetIssueDevelopmentStatusDetail } from '../parameters/getIssueDevelopmentStatusDetail';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export async function getIssueDevelopmentStatusSummary(
  client: Client,
  parameters: GetIssueDevelopmentStatusSummary,
  options?: RequestOptions,
): Promise<DevelopmentStatusSummary> {
  const config: SendRequestOptions<DevelopmentStatusSummary> = {
    url: '/rest/dev-status/1.0/issue/summary',
    method: 'GET',
    searchParams: {
      issueId: parameters.issueId,
    },
    schema: DevelopmentStatusSummarySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getIssueDevelopmentTargets(
  client: Client,
  parameters: GetIssueDevelopmentTargets,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusTargets, 'remoteApps'> {
  return requestPages({
    method: 'getIssueDevelopmentTargets',
    initial: parameters,
    key: 'remoteApps',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DevelopmentStatusTargets> = {
        url: '/rest/dev-status/1.0/issue/targets',
        method: 'GET',
        searchParams: {
          cta: parameters.cta,
          issueId: parameters.issueId,
        },
        schema: DevelopmentStatusTargetsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export async function refreshIssueDevelopmentSummaries(
  client: Client,
  parameters: RefreshIssueDevelopmentSummaries,
  options?: RequestOptions,
): Promise<DevelopmentStatusBulkUpdate> {
  const config: SendRequestOptions<DevelopmentStatusBulkUpdate> = {
    url: '/rest/dev-status/1.0/issue/bulksummary',
    method: 'GET',
    searchParams: {
      issueId: parameters.issueId,
    },
    schema: DevelopmentStatusBulkUpdateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getStaleIssueIds(
  client: Client,
  parameters: GetStaleIssueIds,
  options?: RequestOptions,
): PageRequest<number[]> {
  return requestPages({
    method: 'getStaleIssueIds',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<number[]> = {
        url: '/rest/dev-status/1.0/issue/stale-issues',
        method: 'GET',
        searchParams: {
          versionId: parameters.versionId,
          maxResults: parameters.maxResults,
        },
        schema: z.array(z.number()),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getBrokenProviders(
  client: Client,
  parameters: GetBrokenProviders,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusSource[]> {
  return requestPages({
    method: 'getBrokenProviders',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DevelopmentStatusSource[]> = {
        url: '/rest/dev-status/1.0/issue/broken-providers',
        method: 'GET',
        searchParams: {
          versionId: parameters.versionId,
        },
        schema: z.array(DevelopmentStatusSourceSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export async function getProviderAuthenticationStatus(
  client: Client,
  parameters: GetProviderAuthenticationStatus,
  options?: RequestOptions,
): Promise<DevelopmentStatusAuthentication> {
  const config: SendRequestOptions<DevelopmentStatusAuthentication> = {
    url: '/rest/dev-status/1.0/provider/auth-status',
    method: 'GET',
    searchParams: {
      applicationType: parameters.applicationType,
    },
    schema: DevelopmentStatusAuthenticationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getBuildTriggerApps(
  client: Client,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusBuildApp[]> {
  return requestPages({
    method: 'getBuildTriggerApps',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<DevelopmentStatusBuildApp[]> = {
        url: '/rest/dev-status/1.0/trigger/build/config/apps',
        method: 'GET',
        schema: z.array(DevelopmentStatusBuildAppSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getBuildTriggerEnvironments(
  client: Client,
  parameters: GetBuildTriggerEnvironments,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusDeploymentProject[]> {
  return requestPages({
    method: 'getBuildTriggerEnvironments',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<DevelopmentStatusDeploymentProject[]> = {
        url: `/rest/dev-status/1.0/trigger/build/config/apps/${encodeURIComponent(parameters.appLinkId)}/environments`,
        method: 'GET',
        schema: z.array(DevelopmentStatusDeploymentProjectSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getPullRequestTriggerDiagnostics(
  client: Client,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusDiagnostics, 'appLinkDiagnosticResults'> {
  return requestPages({
    method: 'getPullRequestTriggerDiagnostics',
    initial: undefined,
    key: 'appLinkDiagnosticResults',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<DevelopmentStatusDiagnostics> = {
        url: '/rest/dev-status/1.0/trigger/diagnostics/pullrequests',
        method: 'GET',
        schema: DevelopmentStatusDiagnosticsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getPullRequestReopenedTriggerDiagnostics(
  client: Client,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusDiagnostics, 'appLinkDiagnosticResults'> {
  return requestPages({
    method: 'getPullRequestReopenedTriggerDiagnostics',
    initial: undefined,
    key: 'appLinkDiagnosticResults',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<DevelopmentStatusDiagnostics> = {
        url: '/rest/dev-status/1.0/trigger/diagnostics/pullrequestreopened',
        method: 'GET',
        schema: DevelopmentStatusDiagnosticsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getBranchCreatedTriggerDiagnostics(
  client: Client,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusDiagnostics, 'appLinkDiagnosticResults'> {
  return requestPages({
    method: 'getBranchCreatedTriggerDiagnostics',
    initial: undefined,
    key: 'appLinkDiagnosticResults',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<DevelopmentStatusDiagnostics> = {
        url: '/rest/dev-status/1.0/trigger/diagnostics/branchcreated',
        method: 'GET',
        schema: DevelopmentStatusDiagnosticsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getCommitTriggerDiagnostics(
  client: Client,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusDiagnostics, 'appLinkDiagnosticResults'> {
  return requestPages({
    method: 'getCommitTriggerDiagnostics',
    initial: undefined,
    key: 'appLinkDiagnosticResults',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<DevelopmentStatusDiagnostics> = {
        url: '/rest/dev-status/1.0/trigger/diagnostics/commit',
        method: 'GET',
        schema: DevelopmentStatusDiagnosticsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export function getReviewTriggerDiagnostics(
  client: Client,
  options?: RequestOptions,
): PageRequest<DevelopmentStatusDiagnostics, 'appLinkDiagnosticResults'> {
  return requestPages({
    method: 'getReviewTriggerDiagnostics',
    initial: undefined,
    key: 'appLinkDiagnosticResults',
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<DevelopmentStatusDiagnostics> = {
        url: '/rest/dev-status/1.0/trigger/diagnostics/review',
        method: 'GET',
        schema: DevelopmentStatusDiagnosticsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export async function getLabsOptIn(client: Client, options?: RequestOptions): Promise<DevelopmentStatusLabs> {
  const config: SendRequestOptions<DevelopmentStatusLabs> = {
    url: '/rest/dev-status/1.0/labs-opt-in',
    method: 'GET',
    schema: DevelopmentStatusLabsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Internal Jira Software Data Center API. Availability depends on the Jira version and enabled features.
 *
 * @experimental
 */
export async function updateLabsOptIn(
  client: Client,
  parameters: UpdateLabsOptIn,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/dev-status/1.0/labs-opt-in',
    method: 'PUT',
    body: {
      id: parameters.id,
      allowed: parameters.allowed,
      optedIn: parameters.optedIn,
      optedInByAdmin: parameters.optedInByAdmin,
      dismissed: parameters.dismissed,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Starts an administrative migration of the development summary table.
 *
 * @experimental
 */
export async function startDevelopmentSummaryMigration(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/dev-status/1.0/devsummarytable/migrate',
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes the stored development summary for an issue and provider. Requires administrative access.
 *
 * @experimental
 */
export async function deleteDevelopmentSummary(
  client: Client,
  parameters: DeleteDevelopmentSummary,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/dev-status/1.0/devsummarytable/delete',
    method: 'POST',
    searchParams: {
      issueId: parameters.issueId,
      providerKey: parameters.providerKey,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Receives an integration notification. Jira requires a signed request from an authorized provider.
 *
 * @experimental
 */
export async function updateDevelopmentSummaryFromWebhook(
  client: Client,
  parameters: UpdateDevelopmentSummaryFromWebhook,
  options?: RequestOptions,
): Promise<string> {
  const config: SendRequestOptions<string> = {
    url: '/rest/dev-status/1.0/webhooks/update-summary',
    method: 'POST',
    headers: {
      Accept: 'text/plain',
    },
    body: {
      issueKeys: parameters.issueKeys,
      sourceId: parameters.sourceId,
      sourceUrl: parameters.sourceUrl,
    },
    schema: z.string(),
    responseParser: response => response.text(),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns development information associated with an issue. Uses the internal Jira Software Data Center Development
 * panel API, whose contract may change between Jira versions and integrations. Integration-specific response fields are
 * preserved. See [Atlassian development detail
 * examples](https://support.atlassian.com/jira/kb/how-to-retrieve-pull-request-and-bitbucket-repo-and-branch-information-from-an-issue-using-rest-api/)
 * and [a repository
 * response](https://support.atlassian.com/jira/kb/access-git-repo-commit-data-via-jira-rest-api-in-development-panel-data/).
 *
 * @experimental
 */
export async function getIssueDevelopmentStatusDetail(
  client: Client,
  parameters: GetIssueDevelopmentStatusDetail,
  options?: RequestOptions,
): Promise<DevelopmentStatusDetail> {
  const config: SendRequestOptions<DevelopmentStatusDetail> = {
    url: '/rest/dev-status/1.0/issue/detail',
    method: 'GET',
    searchParams: {
      issueId: parameters.issueId,
      applicationType: parameters.applicationType,
      dataType: parameters.dataType,
    },
    schema: DevelopmentStatusDetailSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

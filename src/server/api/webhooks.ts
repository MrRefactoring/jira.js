import { type PageRequest, requestPages } from '#/core/pageRequest';
import { WebhookSchema, type Webhook } from '../models/webhook';
import { WebhookStatisticsSchema, type WebhookStatistics } from '../models/webhookStatistics';
import {
  GetWebhookStatisticsSummarySchema,
  type GetWebhookStatisticsSummary,
} from '../models/getWebhookStatisticsSummary';
import { WebhookTransitionSchema, type WebhookTransition } from '../models/webhookTransition';
import { WebhookInvocationSchema, type WebhookInvocation } from '../models/webhookInvocation';
import type { GetWebhooks } from '../parameters/getWebhooks';
import type { CreateWebhook } from '../parameters/createWebhook';
import type { GetWebhook } from '../parameters/getWebhook';
import type { UpdateWebhook } from '../parameters/updateWebhook';
import type { DeleteWebhook } from '../parameters/deleteWebhook';
import type { GetWebhookStatistics } from '../parameters/getWebhookStatistics';
import type { GetWebhookStatisticsSummary as GetWebhookStatisticsSummaryParameters } from '../parameters/getWebhookStatisticsSummary';
import type { GetWebhookTransitions } from '../parameters/getWebhookTransitions';
import type { GetLatestWebhookInvocation } from '../parameters/getLatestWebhookInvocation';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Returns the webhooks registered in this instance. Requires administrator permission. */
export function getWebhooks(
  client: Client,
  parameters?: GetWebhooks,
  options?: RequestOptions,
): PageRequest<Webhook[]> {
  return requestPages({
    method: 'getWebhooks',
    initial: parameters,
    key: null,
    strategy: 'start',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Webhook[]> = {
        url: '/rest/jira-webhook/1.0/webhooks',
        method: 'GET',
        searchParams: {
          event: parameters?.event,
          statistics: parameters?.statistics,
          start: parameters?.start,
          limit: parameters?.limit,
        },
        schema: z.array(WebhookSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Registers a webhook. Requires administrator permission. */
export async function createWebhook(
  client: Client,
  parameters: CreateWebhook,
  options?: RequestOptions,
): Promise<Webhook> {
  const config: SendRequestOptions<Webhook> = {
    url: '/rest/jira-webhook/1.0/webhooks',
    method: 'POST',
    body: {
      name: parameters.name,
      url: parameters.url,
      events: parameters.events,
      filters: parameters.filters,
      excludeBody: parameters.excludeBody,
      configuration: parameters.configuration,
      active: parameters.active,
      credentials: parameters.credentials,
      sslVerificationRequired: parameters.sslVerificationRequired,
    },
    schema: WebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns a registered webhook. Requires administrator permission. */
export async function getWebhook(client: Client, parameters: GetWebhook, options?: RequestOptions): Promise<Webhook> {
  const config: SendRequestOptions<Webhook> = {
    url: `/rest/jira-webhook/1.0/webhooks/${encodeURIComponent(parameters.webhookId)}`,
    method: 'GET',
    searchParams: {
      statistics: parameters.statistics,
    },
    schema: WebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Replaces a registered webhook. Requires administrator permission. */
export async function updateWebhook(
  client: Client,
  parameters: UpdateWebhook,
  options?: RequestOptions,
): Promise<Webhook> {
  const config: SendRequestOptions<Webhook> = {
    url: `/rest/jira-webhook/1.0/webhooks/${encodeURIComponent(parameters.webhookId)}`,
    method: 'PUT',
    body: {
      name: parameters.name,
      url: parameters.url,
      events: parameters.events,
      filters: parameters.filters,
      excludeBody: parameters.excludeBody,
      configuration: parameters.configuration,
      active: parameters.active,
      credentials: parameters.credentials,
      sslVerificationRequired: parameters.sslVerificationRequired,
    },
    schema: WebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Unregisters a webhook. Requires administrator permission. */
export async function deleteWebhook(
  client: Client,
  parameters: DeleteWebhook,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/jira-webhook/1.0/webhooks/${encodeURIComponent(parameters.webhookId)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns how a webhook has been delivering. Requires administrator permission. */
export async function getWebhookStatistics(
  client: Client,
  parameters: GetWebhookStatistics,
  options?: RequestOptions,
): Promise<WebhookStatistics> {
  const config: SendRequestOptions<WebhookStatistics> = {
    url: `/rest/jira-webhook/1.0/webhooks/${encodeURIComponent(parameters.webhookId)}/statistics`,
    method: 'GET',
    searchParams: {
      event: parameters.event,
    },
    schema: WebhookStatisticsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns the delivery statistics of a webhook, one entry per event it delivers. Requires administrator permission. */
export async function getWebhookStatisticsSummary(
  client: Client,
  parameters: GetWebhookStatisticsSummaryParameters,
  options?: RequestOptions,
): Promise<GetWebhookStatisticsSummary> {
  const config: SendRequestOptions<GetWebhookStatisticsSummary> = {
    url: `/rest/jira-webhook/1.0/webhooks/${encodeURIComponent(parameters.webhookId)}/statistics/summary`,
    method: 'GET',
    schema: GetWebhookStatisticsSummarySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns the workflow transitions linked to this webhook. Requires administrator permission. */
export function getWebhookTransitions(
  client: Client,
  parameters: GetWebhookTransitions,
  options?: RequestOptions,
): PageRequest<WebhookTransition[]> {
  return requestPages({
    method: 'getWebhookTransitions',
    initial: parameters,
    key: null,
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<WebhookTransition[]> = {
        url: `/rest/jira-webhook/1.0/webhooks/${encodeURIComponent(parameters.webhookId)}/transitions`,
        method: 'GET',
        searchParams: {
          statistics: parameters.statistics,
        },
        schema: z.array(WebhookTransitionSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Returns the most recent matching delivery, or undefined if none exists. Requires administrator permission. */
export async function getLatestWebhookInvocation(
  client: Client,
  parameters: GetLatestWebhookInvocation,
  options?: RequestOptions,
): Promise<WebhookInvocation | undefined> {
  const config: SendRequestOptions<WebhookInvocation> = {
    url: `/rest/jira-webhook/1.0/webhooks/${encodeURIComponent(parameters.webhookId)}/latest`,
    method: 'GET',
    searchParams: {
      event: parameters.event,
      outcome: parameters.outcome,
    },
    schema: WebhookInvocationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

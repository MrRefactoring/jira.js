import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageWebhookSchema } from '../models/pageWebhook';
import type { Page } from '../models/page';
import type { Webhook } from '../models/webhook';
import {
  ContainerForRegisteredWebhooksSchema,
  type ContainerForRegisteredWebhooks,
} from '../models/containerForRegisteredWebhooks';
import { FailedWebhooksSchema, type FailedWebhooks } from '../models/failedWebhooks';
import { WebhooksExpirationDateSchema, type WebhooksExpirationDate } from '../models/webhooksExpirationDate';
import type { GetDynamicWebhooksForApp } from '../parameters/getDynamicWebhooksForApp';
import type { RegisterDynamicWebhooks } from '../parameters/registerDynamicWebhooks';
import type { DeleteWebhookById } from '../parameters/deleteWebhookById';
import type { GetFailedWebhooks } from '../parameters/getFailedWebhooks';
import type { RefreshWebhooks } from '../parameters/refreshWebhooks';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of the
 * webhooks registered by the calling app.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Only
 * [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth
 * 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.
 */
export function getDynamicWebhooksForApp(
  client: Client,
  parameters?: GetDynamicWebhooksForApp,
  options?: RequestOptions,
): PageRequest<Page<Webhook>, 'values'> {
  return requestPages({
    method: 'getDynamicWebhooksForApp',
    initial: parameters,
    key: 'values',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Webhook>> = {
        url: '/rest/api/3/webhook',
        method: 'GET',
        searchParams: {
          startAt: parameters?.startAt,
          maxResults: parameters?.maxResults,
        },
        schema: PageWebhookSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Registers webhooks.
 *
 * **NOTE:** for non-public OAuth apps, webhooks are delivered only if there is a match between the app owner and the
 * user who registered a dynamic webhook.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Only
 * [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth
 * 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.
 */
export async function registerDynamicWebhooks(
  client: Client,
  parameters: RegisterDynamicWebhooks,
  options?: RequestOptions,
): Promise<ContainerForRegisteredWebhooks> {
  const config: SendRequestOptions<ContainerForRegisteredWebhooks> = {
    url: '/rest/api/3/webhook',
    method: 'POST',
    body: {
      url: parameters.url,
      webhooks: parameters.webhooks,
    },
    schema: ContainerForRegisteredWebhooksSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Removes webhooks by ID. Only webhooks registered by the calling app are removed. If webhooks created by other apps
 * are specified, they are ignored.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Only
 * [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth
 * 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.
 */
export async function deleteWebhookById(
  client: Client,
  parameters: DeleteWebhookById,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/3/webhook',
    method: 'DELETE',
    body: {
      webhookIds: parameters.webhookIds,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns webhooks that have recently failed to be delivered to the requesting app after the maximum number of retries.
 *
 * After 72 hours the failure may no longer be returned by this operation.
 *
 * The oldest failure is returned first.
 *
 * This method uses a cursor-based pagination. To request the next page use the failure time of the last webhook on the
 * list as the `failedAfter` value or use the URL provided in `next`.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Only
 * [Connect apps](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) can use this operation.
 *
 * @experimental
 */
export function getFailedWebhooks(
  client: Client,
  parameters?: GetFailedWebhooks,
  options?: RequestOptions,
): PageRequest<FailedWebhooks, 'values'> {
  return requestPages({
    method: 'getFailedWebhooks',
    initial: parameters,
    key: 'values',
    strategy: 'after',
    fetchPage: async parameters => {
      const config: SendRequestOptions<FailedWebhooks> = {
        url: '/rest/api/3/webhook/failed',
        method: 'GET',
        searchParams: {
          maxResults: parameters?.maxResults,
          after: parameters?.after,
        },
        schema: FailedWebhooksSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Extends the life of webhook. Webhooks registered through the REST API expire after 30 days. Call this operation to
 * keep them alive.
 *
 * Unrecognized webhook IDs (those that are not found or belong to other apps) are ignored.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Only
 * [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth
 * 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.
 */
export async function refreshWebhooks(
  client: Client,
  parameters: RefreshWebhooks,
  options?: RequestOptions,
): Promise<WebhooksExpirationDate> {
  const config: SendRequestOptions<WebhooksExpirationDate> = {
    url: '/rest/api/3/webhook/refresh',
    method: 'PUT',
    body: {
      webhookIds: parameters.webhookIds,
    },
    schema: WebhooksExpirationDateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

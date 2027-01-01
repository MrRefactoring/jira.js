import { type PageRequest, requestPages } from '#/core/pageRequest';
import { NodeSchema, type Node } from '../models/node';
import { ClusterStateSchema, type ClusterState } from '../models/clusterState';
import type { RequestCurrentIndexFromNode } from '../parameters/requestCurrentIndexFromNode';
import type { DeleteNode } from '../parameters/deleteNode';
import type { ChangeNodeStateToOffline } from '../parameters/changeNodeStateToOffline';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/**
 * Request current index from node (the request is processed asynchronously).
 *
 * @deprecated Deprecated since Jira 10.4 and marked for removal by Atlassian.
 */
export async function requestCurrentIndexFromNode(
  client: Client,
  parameters: RequestCurrentIndexFromNode,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/cluster/index-snapshot/${encodeURIComponent(parameters.nodeId)}`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete the node from the cluster if state of node is OFFLINE. */
export async function deleteNode(client: Client, parameters: DeleteNode, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/cluster/node/${encodeURIComponent(parameters.nodeId)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Change the node's state to offline if the node is reporting as active, but is not alive. */
export async function changeNodeStateToOffline(
  client: Client,
  parameters: ChangeNodeStateToOffline,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/2/cluster/node/${encodeURIComponent(parameters.nodeId)}/offline`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns all nodes in cluster. */
export function getAllNodes(client: Client, options?: RequestOptions): PageRequest<Node[]> {
  return requestPages({
    method: 'getAllNodes',
    initial: undefined,
    key: null,
    strategy: 'single',
    fetchPage: async () => {
      const config: SendRequestOptions<Node[]> = {
        url: '/rest/api/2/cluster/nodes',
        method: 'GET',
        schema: z.array(NodeSchema),
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/** Approves the cluster upgrade. */
export async function approveUpgrade(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/2/cluster/zdu/approve',
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Cancels the ongoing cluster upgrade. */
export async function cancelUpgrade(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/2/cluster/zdu/cancel',
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Retries the cluster upgrade. */
export async function acknowledgeErrors(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/2/cluster/zdu/retryUpgrade',
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Starts the cluster upgrade. */
export async function setReadyToUpgrade(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/2/cluster/zdu/start',
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns the current state of the cluster upgrade. */
export async function getState(client: Client, options?: RequestOptions): Promise<ClusterState> {
  const config: SendRequestOptions<ClusterState> = {
    url: '/rest/api/2/cluster/zdu/state',
    method: 'GET',
    schema: ClusterStateSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

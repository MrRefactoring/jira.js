import type { PageRequest } from '#/core/pageRequest';
import { type ClientConfig, type RequestOptions, ATLASSIAN_GATEWAY, createClient } from '#/core';
import type { AuthBasic, AuthBasicPassword, AuthBearer, AuthOAuth2 } from '#/core';
import { authBasicApiTokenSchema } from '#/core/schemas/auth';
import * as eventActions from './api/eventActions';
import * as events from './api/events';
import * as eventQueries from './api/eventQueries';
import type {
  GetEventActions,
  GetWorkspaceEvents,
  ListWorkspaceEventQueries,
  CreateWorkspaceEventQuery,
  GetWorkspaceEventQuery,
  GetWorkspaceEventQueryResults,
  CancelWorkspaceEventQuery,
} from './parameters';
import type { EventActionPage, WorkspaceEventPage, EventQueryPage, EventQueryEnvelope } from './models';

export type AuditLogClientConfig = Omit<ClientConfig, 'auth' | 'host'> &
  ({ auth: Exclude<AuthBasic, AuthBasicPassword> | AuthBearer; host?: string } | { auth: AuthOAuth2; host?: never });

function auditConfig(config: AuditLogClientConfig) {
  if (config.auth.type === 'basic') {
    authBasicApiTokenSchema.parse(config.auth);
  }

  return { ...config, host: config.host ?? ATLASSIAN_GATEWAY };
}

export function createAuditLogClient(config: AuditLogClientConfig) {
  const client = createClient(auditConfig(config));

  return {
    eventActions: {
      getEventActions: (parameters: GetEventActions, options?: RequestOptions): PageRequest<EventActionPage, 'data'> =>
        eventActions.getEventActions(client, parameters, options),
    },
    events: {
      getWorkspaceEvents: (
        parameters: GetWorkspaceEvents,
        options?: RequestOptions,
      ): PageRequest<WorkspaceEventPage, 'data'> => events.getWorkspaceEvents(client, parameters, options),
    },
    eventQueries: {
      listWorkspaceEventQueries: (
        parameters: ListWorkspaceEventQueries,
        options?: RequestOptions,
      ): PageRequest<EventQueryPage, 'data'> => eventQueries.listWorkspaceEventQueries(client, parameters, options),
      createWorkspaceEventQuery: (
        parameters: CreateWorkspaceEventQuery,
        options?: RequestOptions,
      ): Promise<EventQueryEnvelope> => eventQueries.createWorkspaceEventQuery(client, parameters, options),
      getWorkspaceEventQuery: (
        parameters: GetWorkspaceEventQuery,
        options?: RequestOptions,
      ): Promise<EventQueryEnvelope> => eventQueries.getWorkspaceEventQuery(client, parameters, options),
      getWorkspaceEventQueryResults: (
        parameters: GetWorkspaceEventQueryResults,
        options?: RequestOptions,
      ): Promise<WorkspaceEventPage | undefined> =>
        eventQueries.getWorkspaceEventQueryResults(client, parameters, options),
      cancelWorkspaceEventQuery: (parameters: CancelWorkspaceEventQuery, options?: RequestOptions): Promise<void> =>
        eventQueries.cancelWorkspaceEventQuery(client, parameters, options),
    },
  };
}

export type AuditLogClient = ReturnType<typeof createAuditLogClient>;

import { expect, expectTypeOf, it, vi } from 'vitest';
import { createAuditLogClient, type AuditLogClientConfig } from '#/index';
import { CreateWorkspaceEventQuerySchema } from '#/auditLog/parameters';
import type { AuthBasicPassword } from '#/core';

const workspaceId = 'ari:cloud:jira::site/abc';
const base = 'https://api.atlassian.com/audit-log/v1/workspaces/ari%3Acloud%3Ajira%3A%3Asite%2Fabc';
const self = base + '/events';

it('rejects Data Center passwords before creating a Cloud audit client', () => {
  expectTypeOf<AuthBasicPassword>().not.toExtend<AuditLogClientConfig['auth']>();
  const auth = { type: 'basic', username: 'user', password: 'secret' };
  expect(() => Reflect.apply(createAuditLogClient, undefined, [{ auth }])).toThrow();
});

it('requires at least one asynchronous filter and both or neither time bound', async () => {
  const fetch = vi.fn<typeof globalThis.fetch>();
  const { eventQueries } = createAuditLogClient({
    auth: {
      type: 'bearer',
      token: 'token',
    },
    fetch,
  });

  for (const filters of [{}, { from: 0 }, { to: 1, q: 'text' }]) {
    const input = { workspaceId, filters };
    expect(CreateWorkspaceEventQuerySchema.safeParse(input).success).toBe(false);
    await expect(eventQueries.createWorkspaceEventQuery(input)).rejects.toThrow();
  }

  for (const filters of [{ action: ['test'] }, { q: 'text' }, { from: 0, to: 1 }]) {
    expect(CreateWorkspaceEventQuerySchema.safeParse({ workspaceId, filters }).success).toBe(true);
  }
  expect(fetch).not.toHaveBeenCalled();
});

it('requests global audit events with OAuth, preserving filters across linked pages', async () => {
  const attributes = { time: '2026-12-17T00:00:00Z', action: 'sample', actor: { id: '1' }, context: [] };
  const event = { id: 'a', type: 'events', attributes };
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockResolvedValueOnce(
      Response.json({
        data: [event],
        links: {
          self,
          next: self + '?cursor=a%2Bb',
        },
        meta: {},
      }),
    )
    .mockResolvedValueOnce(
      Response.json({
        data: [],
        links: {
          self,
          next: null,
        },
        meta: {},
      }),
    );
  const audit = createAuditLogClient({
    auth: {
      type: 'oauth2',
      accessToken: 'token',
    },
    fetch,
    onSchemaMismatch: 'throw',
  });
  const actors = [{ id: 'a&b' }];
  const locations = [{ city: 'New York' }];
  const action = ['one', 'two'];
  const request = audit.events.getWorkspaceEvents({
    workspaceId,
    actors,
    action,
    locations,
    from: 123,
    'Accept-Language': 'de-DE',
  });
  const ids = [];

  for await (const entry of request) {
    ids.push(entry.id);
  }
  expect(ids).toEqual(['a']);
  expect(fetch).toHaveBeenCalledTimes(2);

  for (const [i, [input, init]] of fetch.mock.calls.entries()) {
    const url = new URL(String(input));
    expect(url.origin + url.pathname).toBe(self);
    expect(url.searchParams.getAll('action')).toEqual(action);
    expect(url.searchParams.getAll('actors')).toEqual([JSON.stringify(actors)]);
    expect(url.searchParams.getAll('locations')).toEqual([JSON.stringify(locations)]);
    expect(url.searchParams.get('from')).toBe('123');
    expect(url.searchParams.get('cursor')).toBe(i ? 'a+b' : null);
    expect(init?.headers).toMatchObject({ Authorization: 'Bearer token', 'Accept-Language': 'de-DE' });
  }
});

it('distinguishes an accepted query, pending results and an empty completed page', async () => {
  const queryId = 'a/b';
  const path = base + '/event-queries/a%2Fb';
  const links = { self: path, results: path + '/results', cancel: path + '/cancel' };
  const filters = { from: 1, to: 2, action: ['test'] };
  const data = {
    id: queryId,
    type: 'eventQueries',
    attributes: {
      status: 'QUEUED',
      filters,
    },
    links,
  };
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockResolvedValueOnce(Response.json({ data: [], links: { self }, meta: { total: 0 } }))
    .mockResolvedValueOnce(Response.json({ data }, { status: 202 }))
    .mockResolvedValueOnce(Response.json({ data: [data], links: { self } }))
    .mockResolvedValueOnce(Response.json({ data }))
    .mockResolvedValueOnce(new Response(null, { status: 202, headers: { 'Retry-After': '5' } }))
    .mockResolvedValueOnce(Response.json({ data: [], links: { self }, meta: {} }))
    .mockResolvedValueOnce(new Response(null, { status: 202 }));
  const { eventActions, eventQueries } = createAuditLogClient({
    auth: {
      type: 'basic',
      email: 'user@example.com',
      apiToken: 'token',
    },
    fetch,
    onSchemaMismatch: 'throw',
  });
  expect((await eventActions.getEventActions({ workspaceId })).data).toEqual([]);
  expect((await eventQueries.createWorkspaceEventQuery({ workspaceId, filters })).data.id).toBe(queryId);
  expect((await eventQueries.listWorkspaceEventQueries({ workspaceId })).data).toEqual([data]);
  const params = { workspaceId, queryId };
  expect((await eventQueries.getWorkspaceEventQuery(params)).data.attributes.status).toBe('QUEUED');
  expect(await eventQueries.getWorkspaceEventQueryResults(params)).toBeUndefined();
  expect((await eventQueries.getWorkspaceEventQueryResults(params))?.data).toEqual([]);
  await eventQueries.cancelWorkspaceEventQuery(params);
  expect(fetch.mock.calls[1][1]?.body).toBe(JSON.stringify({ filters }));
  expect(fetch.mock.calls.map(([url, init]) => [init?.method, url])).toEqual([
    ['GET', base + '/event-actions'],
    ['POST', base + '/event-queries'],
    ['GET', base + '/event-queries'],
    ['GET', path],
    ['GET', links.results],
    ['GET', links.results],
    ['POST', links.cancel],
  ]);
});

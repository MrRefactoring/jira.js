import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import {
  createCloudClient,
  createAgileClient,
  createServerClient,
  createServiceDeskClient,
  createAdminClient,
  createUserProvisioningClient,
  PaginationError,
} from '#/index';
import type { Issue, PageString } from '#/cloud/models';
import { requestPages } from '#/core/pageRequest';
import { paginatedResponse } from '#/tests';

const host = 'https://example.atlassian.net';
const auth = { type: 'bearer' as const, token: 'token' };

async function collect<T>(request: AsyncIterable<T>) {
  const values: T[] = [];

  for await (const item of request) {
    values.push(item);
  }

  return values;
}

function pages(...responses: unknown[]) {
  const fetch = vi.fn<typeof globalThis.fetch>(async () => {
    if (!responses.length) {
      throw new Error('Unexpected request');
    }

    return Response.json(responses.shift());
  });

  return { host, fetch, auth, onSchemaMismatch: 'throw' as const };
}

it('uses enhanced issue lists and keeps the reconciliation set across Software pages', async () => {
  const params = {
    fields: ['softArchived', 'summary'],
    expand: ['names', 'schema'],
    reconcileIssues: [41, 42],
    maxResults: 10,
    validateQuery: false,
  };
  const board = { ...params, boardId: 1 };
  const sprint = { ...params, sprintId: 2 };
  const issue = {
    id: '42',
    key: 'EX-42',
    self: host,
    fields: {
      softArchived: {
        isArchived: true,
        archivedBy: { accountId: 'a' },
      },
    },
  };
  const config = pages();
  const agile = createAgileClient(config);
  const routes = [
    ['board/1/issue', () => agile.board.getIssuesForBoard(board)],
    ['board/1/backlog', () => agile.board.getIssuesForBacklog(board)],
    ['board/1/epic/3/issue', () => agile.board.getBoardIssuesForEpic({ ...board, epicId: 3 })],
    ['board/1/epic/none/issue', () => agile.board.getIssuesWithoutEpicForBoard(board)],
    ['board/1/sprint/2/issue', () => agile.board.getBoardIssuesForSprint({ ...board, sprintId: 2 })],
    ['epic/EX-3/issue', () => agile.epic.getIssuesForEpic({ ...params, epicIdOrKey: 'EX-3' })],
    ['epic/none/issue', () => agile.epic.getIssuesWithoutEpic(params)],
    ['sprint/2/issue', () => agile.sprint.getIssuesForSprint(sprint)],
  ] as const;

  for (const [route, request] of routes) {
    config.fetch
      .mockClear()
      .mockResolvedValueOnce(Response.json({ issues: [], nextPageToken: 'a+/=', isLast: false }))
      .mockResolvedValueOnce(Response.json({ issues: [issue], nextPageToken: null, isLast: true }));
    const results = await collect(request());
    expect(results).toEqual([issue]);
    expectTypeOf(results[0].fields?.softArchived?.archivedBy?.accountId).toEqualTypeOf<string | undefined>();
    expect(config.fetch).toHaveBeenCalledTimes(2);

    for (const [index, [input, init]] of config.fetch.mock.calls.entries()) {
      const url = new URL(String(input));
      expect(init?.method).toBe('GET');
      expect(url.pathname).toBe('/rest/software/1.0/' + route);
      expect(url.searchParams.has('startAt')).toBe(false);
      expect(url.searchParams.get('nextPageToken')).toBe(index ? 'a+/=' : null);
      expect(url.searchParams.getAll('reconcileIssues')).toEqual(['41', '42']);
      expect(url.searchParams.get('fields')).toBe('softArchived,summary');
      expect(url.searchParams.getAll('expand')).toEqual(['names,schema']);
      expect(url.searchParams.get('validateQuery')).toBe('false');
    }
  }
});

it('retains all requested service desks when paging customer requests', async () => {
  const config = pages({ values: [], isLastPage: true });
  await createServiceDeskClient(config).request.getCustomerRequests({ serviceDeskIds: ['1', '2'] });
  const url = new URL(String(config.fetch.mock.calls[0][0]));
  expect(url.searchParams.getAll('serviceDeskIds')).toEqual(['1', '2']);
});

describe('requestPages', () => {
  it('infers the input, page and nested item from the options', async () => {
    const request = requestPages({
      method: 'search',
      initial: { query: 'project = EX' },
      key: 'data.values',
      strategy: 'nextPageToken',
      fetchPage: async parameters => {
        expectTypeOf(parameters).toEqualTypeOf<{ query: string }>();

        return { data: { values: [parameters.query] } };
      },
    });

    expectTypeOf(await request).toEqualTypeOf<{ data: { values: string[] } }>();
    expectTypeOf(await collect(request)).toEqualTypeOf<string[]>();
    expect(await collect(request)).toEqual(['project = EX']);
  });

  it.each([
    ['startAt', { startAt: 0 }, { startAt: 1 }],
    ['start', { start: 0 }, { start: 1 }],
    ['startIndex', { startIndex: 1 }, { startIndex: 2 }],
    ['offset', { offset: 0 }, { offset: 1 }],
    ['page', { pageNumber: 1 }, { page: 2 }],
    ['after', { next: '?after=2' }, { after: 2 }],
    ['since', { nextPage: '?since=2' }, { since: 2 }],
    ['nextPageToken', { nextPageToken: 't' }, { nextPageToken: 't' }],
    ['cursor', { nextCursor: 't' }, { cursor: 't' }],
    ['linkCursor', { links: { next: 't' } }, { cursor: 't' }],
    ['linkUrl', { links: { next: '?cursor=t' } }, { cursor: 't' }],
    ['articleCursor', { _links: { next: '?cursor=t' } }, { cursor: 't' }],
    ['poll', { meta: { next: 't' } }, { cursor: 't' }],
  ] as const)('advances %s and retains the initial filters', async (strategy, metadata, continuation) => {
    const initial = { filter: 'open' };
    const fetchPage = vi
      .fn<(params: typeof initial) => Promise<{ values: number[]; isLast?: boolean }>>()
      .mockResolvedValueOnce({ values: [1], ...metadata })
      .mockResolvedValueOnce({ values: [2], isLast: true });
    const request = requestPages({ method: 'list', initial, key: 'values', strategy, fetchPage });

    expect(await collect(request)).toEqual([1, 2]);
    expect(fetchPage.mock.calls).toEqual([[initial], [{ filter: 'open', ...continuation }]]);
    expect(initial).toEqual({ filter: 'open' });
  });

  it('takes a single array page without parameters and preserves the abort reason', async () => {
    const controller = new AbortController();
    const request = requestPages({
      method: 'list',
      initial: undefined,
      key: null,
      strategy: 'single',
      fetchPage: async parameters => {
        expectTypeOf(parameters).toBeUndefined();

        return [1, 2];
      },
      signal: controller.signal,
    });

    expectTypeOf(await request).toEqualTypeOf<number[]>();
    expect(await collect(request)).toEqual([1, 2]);
    controller.abort(new Error('cancelled'));
    await expect(collect(request)).rejects.toBe(controller.signal.reason);
  });
});

describe('iterable requests', () => {
  it('shares page one, reads the server offset, and restarts each iterator independently', async () => {
    const next = { values: ['b'], isLast: true };
    const config = pages({ values: ['a'], nextPage: host + '/rest/api/3/label?startAt=6' }, next, next);
    const params = { startAt: 2, maxResults: 4 };
    const request = createCloudClient(config).labels.getAllLabels(params);

    expectTypeOf(request).toExtend<AsyncIterable<string>>();
    expect((await request).values).toEqual(['a']);

    for await (const value of request) {
      expect(value).toBe('a');
      break;
    }
    expect(config.fetch).toHaveBeenCalledTimes(1);
    expect(await Promise.all([collect(request), collect(request)])).toEqual([
      ['a', 'b'],
      ['a', 'b'],
    ]);
    expect(config.fetch.mock.calls.map(([url]) => new URL(String(url)).searchParams.get('startAt'))).toEqual([
      '2',
      '6',
      '6',
    ]);
    expect(params.startAt).toBe(2);
  });

  it.each(['searchIssues', 'searchIssuesPost'] as const)('follows empty token pages with %s', async method => {
    const config = pages({ issues: [], nextPageToken: 'more' }, { issues: [{ key: 'EX-1' }], isLast: true });
    const request = createCloudClient(config).issueSearch[method]({ jql: { project: 'EX' } });
    const result = await collect(request);
    expectTypeOf(result).toEqualTypeOf<Issue[]>();
    expect(result).toEqual([{ key: 'EX-1' }]);
    const [url, options] = config.fetch.mock.calls[1];
    const query = options?.body
      ? JSON.parse(String(options.body))
      : Object.fromEntries(new URL(String(url)).searchParams);

    expect(query).toMatchObject({ nextPageToken: 'more', jql: 'project = "EX"' });
  });

  it('rejects repeated tokens without following them again', async () => {
    const config = pages({ nextPageToken: 'first' }, { nextPageToken: 'second' }, { nextPageToken: 'first' });
    const request = createCloudClient(config).issueSearch.searchIssues();
    const result = collect(request);
    await expect(result).rejects.toBeInstanceOf(PaginationError);
    await expect(result).rejects.toMatchObject({ method: 'searchIssues', page: 3, reason: 'repeated-cursor' });
    expect(config.fetch).toHaveBeenCalledTimes(3);
  });

  it('rejects offsets that cannot advance', async () => {
    const request = createCloudClient(pages({ values: [], isLast: false })).labels.getAllLabels();
    await expect(collect(request)).rejects.toMatchObject({ reason: 'invalid-offset' });
  });

  it('preserves the abort reason between two items', async () => {
    const controller = new AbortController();
    const config = pages({ values: ['a', 'b'], isLast: false });
    const request = createCloudClient(config).labels.getAllLabels(undefined, { signal: controller.signal });
    const iterator = request[Symbol.asyncIterator]();
    expect((await iterator.next()).value).toBe('a');
    controller.abort(new Error('stop'));
    await expect(iterator.next()).rejects.toBe(controller.signal.reason);
    expect(config.fetch).toHaveBeenCalledTimes(1);
  });

  it('uses the JSM next link without forwarding credentials to its host', async () => {
    const config = pages(
      { values: [], _links: { next: 'https://other.invalid/?start=20' }, isLastPage: false },
      { values: [{ id: '2' }], isLastPage: true },
    );
    const result = await collect(createServiceDeskClient(config).organization.getOrganizations());
    expect(result).toEqual([{ id: '2' }]);
    expect(String(config.fetch.mock.calls[1][0])).toBe(host + '/rest/servicedeskapi/organization?start=20');
  });

  it('extracts an opaque admin cursor from a relative next link', async () => {
    const config = pages({ data: [], links: { next: '?cursor=abc%2Bdef' } }, { data: [] });
    await collect(createAdminClient(config).orgs.getOrgs());
    expect(new URL(String(config.fetch.mock.calls[1][0])).searchParams.get('cursor')).toBe('abc+def');
  });

  it('stops at the one-based SCIM boundary', async () => {
    const config = pages(
      { Resources: [{ id: '1' }], totalResults: 2, startIndex: 1 },
      { Resources: [{ id: '2' }], totalResults: 2, startIndex: 2 },
    );
    const result = await collect(createUserProvisioningClient(config).users.getUsers({ directoryId: 'dir' }));
    expect(result.map(item => item.id)).toEqual(['1', '2']);
    expect(new URL(String(config.fetch.mock.calls[1][0])).searchParams.get('startIndex')).toBe('2');
  });

  it('iterates one response for an array without paging parameters', async () => {
    const config = pages([{ id: 'summary' }]);
    const request = createCloudClient(config).issueFields.getFields();

    expect(await collect(request)).toEqual(await request);
    expect(config.fetch).toHaveBeenCalledTimes(1);
  });

  it('keeps reading short array pages through the first empty response', async () => {
    const config = pages([{ accountId: 'a' }], [{ accountId: 'b' }], []);
    const request = createCloudClient(config).users.getAllUsers({ startAt: 4, maxResults: 50 });

    expect((await collect(request)).map(user => user.accountId)).toEqual(['a', 'b']);
    expect(config.fetch.mock.calls.map(([url]) => new URL(String(url)).searchParams.get('startAt'))).toEqual([
      '4',
      '5',
      '6',
    ]);
  });

  it('stops an ignored startAt before yielding duplicate results', async () => {
    const row = { accountId: 'a' };
    const config = pages([row], [row]);
    const request = createCloudClient(config).users.getAllUsers();
    const iterator = request[Symbol.asyncIterator]();

    expect((await iterator.next()).value).toEqual(row);
    await expect(iterator.next()).rejects.toMatchObject({ reason: 'repeated-page', page: 2 });
  });

  it('uses the token and values from the same nested page', async () => {
    const config = pages(
      {
        projects: {
          values: [],
          nextPageToken: 'more',
        },
      },
      { projects: { values: [{ id: '42' }] } },
    );
    const result = await collect(createCloudClient(config).status.getProjectUsagesForStatus({ statusId: '5' }));
    expectTypeOf(result[0].id).toEqualTypeOf<string | undefined>();
    expect(result).toEqual([{ id: '42' }]);
    expect(new URL(String(config.fetch.mock.calls[1][0])).searchParams.get('nextPageToken')).toBe('more');
  });

  it('retains the original POST body for bulk changelog pages', async () => {
    const config = pages({ issueChangeLogs: [], nextPageToken: 'more' }, { issueChangeLogs: [{ issueId: '1' }] });
    const params = { issueIdsOrKeys: ['EX-1'] };
    expect(await collect(createCloudClient(config).issues.getBulkChangelogs(params))).toEqual([{ issueId: '1' }]);
    expect(JSON.parse(String(config.fetch.mock.calls[1][1]?.body))).toEqual({ ...params, nextPageToken: 'more' });
  });

  it('sends only the cursor in the workspace continuation body', async () => {
    const config = pages({ data: [], links: { next: '?cursor=a%2Bb' } }, { data: [{ id: '1' }] });
    const params = { orgId: 'org', limit: 1, sort: [] };
    expect(await collect(createAdminClient(config).workspaces.queryWorkspaces(params))).toEqual([{ id: '1' }]);
    expect(JSON.parse(String(config.fetch.mock.calls[1][1]?.body))).toEqual({ cursor: 'a+b' });
    expect(params.limit).toBe(1);
  });

  it.each(['listAccountMeterLimits', 'listAccountMeterUsage'] as const)(
    'uses the cursor page size for %s',
    async method => {
      const config = pages(
        {
          data: [],
          links: {
            self: '/',
            next: '?cursor=more',
          },
        },
        { data: [], links: { self: '/' } },
      );
      const request = createAdminClient(config).meters[method]({ orgId: 'org', meterId: 'meter', limit: 1 });
      expect(await request.count()).toBe(0);
      const query = new URL(String(config.fetch.mock.calls[1][0])).searchParams;
      expect(Object.fromEntries(query)).toEqual({ cursor: 'more' });
    },
  );

  it('uses one-based page numbers for Data Center options', async () => {
    const config = pages(...[1, 2, 3].map(id => ({ options: [{ id }], total: 3 })));
    const request = createServerClient(config).issueFields.getCustomFieldOptions({
      customFieldId: '5',
      maxResults: 100,
    });
    expect(await collect(request)).toEqual([{ id: 1 }, { id: 2 }, { id: 3 }]);
    expect(new URL(String(config.fetch.mock.calls[1][0])).searchParams.get('page')).toBe('2');
  });

  it('returns the screen tab page and iterates over its summaries', async () => {
    const tab = { screenId: 1, tabId: 2, tabName: 'Details' };
    const request = createCloudClient(pages({ values: [tab], isLast: true })).screenTabs.getTabsForScreens({
      maxResult: 1,
    });
    expect((await request).values).toEqual([tab]);
    expect(await collect(request)).toEqual([tab]);
  });

  it('exposes each picker collection and keeps the combined method', async () => {
    const result = { users: { users: [{ displayName: 'Sam' }] }, groups: { groups: [{ name: 'Team' }] } };
    const picker = createCloudClient(pages(result, result, result)).groupAndUserPicker;
    const params = { query: 'a' };
    expect(await collect(picker.findUsers(params))).toEqual(result.users.users);
    expect(await collect(picker.findGroups(params))).toEqual(result.groups.groups);
    expect(await picker.findUsersAndGroups(params)).toEqual(result);
  });

  it('mocks the first page, multiple pages, arrays and explicit selectors', async () => {
    const request = paginatedResponse<PageString>({ values: ['a'] }, undefined, [{ values: ['b'] }]);
    expectTypeOf(await request.all()).toEqualTypeOf<string[]>();
    expect(await request).toEqual({ values: ['a'] });
    expect(await collect(request)).toEqual(['a', 'b']);
    expect(await collect(paginatedResponse([1, 2]))).toEqual([1, 2]);
    const nested = paginatedResponse({ custom: { items: ['ok'] } }, page => page.custom.items);
    expect(await collect(nested)).toEqual(['ok']);
    await expect(collect(paginatedResponse({ values: [], issues: [] }))).rejects.toThrow('selector');
  });
});

describe('request collections', () => {
  it('keeps await on the original page and consumes transformed requests lazily', async () => {
    const config = pages({ values: ['a', 'b'], isLast: false }, { values: ['c'], isLast: true });
    const request = createCloudClient(config).labels.getAllLabels();
    const mapped = request.map(async (label, index) => label + index);
    expect((await request).values).toEqual(['a', 'b']);
    expect(await mapped.first()).toBe('a0');
    expect(await mapped.skip(1).limit(1)).toEqual(['b1']);
    expect(await request.find(x => x === 'b')).toBe('b');
    expect(await request.some(x => x === 'a')).toBe(true);
    expect(await request.every(x => x === 'a')).toBe(false);
    expect(config.fetch).toHaveBeenCalledTimes(1);
    expect(await mapped).toEqual(['a0', 'b1', 'c2']);
    expect(config.fetch).toHaveBeenCalledTimes(2);
  });

  it('applies each operation in order across page boundaries', async () => {
    const request = paginatedResponse([1, 2], undefined, [[3, 4], [5]]);
    expect(await request.drop(1).take(3).chunk(2)).toEqual([[2, 3], [4]]);
    expect(await request.dropWhile(x => x < 2).takeWhile(async x => x < 4)).toEqual([2, 3]);
    expect(await request.filter(async x => x % 2 === 0).flatMap(x => [x, -x])).toEqual([2, -2, 4, -4]);
    expect(await request.reduce(async (sum, x) => sum + x, 0)).toBe(15);
    expect(await request.count()).toBe(5);
    expect(await request.toArray()).toEqual(await request.all());
    const visited: number[] = [];
    await request.take(2).forEach(x => visited.push(x));
    expect(visited).toEqual([1, 2]);
    expect(await request.take(0).first()).toBeUndefined();
    expect(() => request.take(-1)).toThrow(RangeError);
    expect(() => request.chunk(0)).toThrow(RangeError);
    expect(() => request.concurrency(1.5)).toThrow(RangeError);
  });

  it('limits concurrent callbacks and preserves source order', async () => {
    let release!: () => void;
    const gate = new Promise<void>(resolve => {
      release = resolve;
    });
    const started: number[] = [];
    const result = paginatedResponse([1, 2, 3])
      .concurrency(2)
      .map(async value => {
        started.push(value);

        if (value === 1) {
          await gate;
        }

        return value;
      })
      .all();
    await vi.waitFor(() => expect(started).toEqual([1, 2]));
    release();
    expect(await result).toEqual([1, 2, 3]);
    const failure = new Error('callback');
    await expect(
      paginatedResponse([1, 2])
        .concurrency(2)
        .map(async value => {
          if (value === 2) {
            throw failure;
          }

          return value;
        })
        .all(),
    ).rejects.toBe(failure);
  });

  it('infers nested mocks and preserves type guards', async () => {
    const request = paginatedResponse({ projects: { values: [{ id: '42' }] } });
    expectTypeOf(await request.first()).toEqualTypeOf<{ id: string } | undefined>();
    expect(await request.all()).toEqual([{ id: '42' }]);
    const strings = paginatedResponse([1, 'a']).filter((value): value is string => typeof value === 'string');
    expectTypeOf(await strings).toEqualTypeOf<string[]>();
    expect(await collect(strings)).toEqual(['a']);
  });
});

describe('issue search collections', () => {
  it('keeps page size and result limit independent without mutating the search', async () => {
    const config = pages(
      { issues: [{ key: 'EX-1' }], nextPageToken: 'more' },
      { issues: [{ key: 'EX-2' }], nextPageToken: 'unused' },
      { issues: [{ key: 'EX-3' }], isLast: true },
    );
    const query = createCloudClient(config).search({ project: 'EX' });
    const firstTwo = query.pageSize(1).limit(2);
    expect(config.fetch).not.toHaveBeenCalled();
    const result = await firstTwo;
    expectTypeOf(result).toEqualTypeOf<Issue[]>();
    expect(result.map(item => item.key)).toEqual(['EX-1', 'EX-2']);
    expect(config.fetch).toHaveBeenCalledTimes(2);
    expect(await query.first()).toEqual({ key: 'EX-3' });
    const bodies = config.fetch.mock.calls.map(([, options]) => JSON.parse(String(options?.body)));
    expect(bodies).toEqual([
      { fields: ['summary'], jql: 'project = "EX"', maxResults: 1 },
      { fields: ['summary'], jql: 'project = "EX"', maxResults: 1, nextPageToken: 'more' },
      { fields: ['summary'], jql: 'project = "EX"' },
    ]);
  });

  it('uses the Cloud estimate only when requested and applies the smallest limit', async () => {
    const config = pages({ count: 21 }, { issues: [{ key: 'EX-1' }], isLast: true });
    const query = createCloudClient(config).search('project = EX').limit(4).take(7);
    expect(await query.estimatedCount()).toBe(4);
    expect(String(config.fetch.mock.calls[0][0])).toContain('/search/approximate-count');
    expect(await query.count()).toBe(1);
    expect(await query.first()).toEqual({ key: 'EX-1' });
    expect(config.fetch).toHaveBeenCalledTimes(2);
  });

  it('uses the Data Center total and counts locally after filtering', async () => {
    const config = pages(
      { issues: [{ key: 'EX-1' }], total: 3 },
      { issues: [{ key: 'EX-2' }, { key: 'EX-3' }], total: 3, startAt: 1 },
    );
    const query = createServerClient(config).search('project = EX').take(2).pageSize(1);
    expectTypeOf(query).not.toHaveProperty('estimatedCount');
    expect(await query.count()).toBe(2);
    expect(config.fetch).toHaveBeenCalledTimes(1);
    expect(await query.filter(x => x.key === 'EX-2').count()).toBe(1);
    expect(config.fetch).toHaveBeenCalledTimes(2);
  });

  it('skips empty searches and rejects invalid sizes before sending a request', async () => {
    const config = pages();
    const query = createCloudClient(config).search('project = EX');
    expect(() => query.pageSize(0)).toThrow(RangeError);
    expect(() => query.limit(-1)).toThrow(RangeError);
    expect(await query.limit(0).estimatedCount()).toBe(0);
    expect(await query.take(0).count()).toBe(0);
    expect(await query.limit(0)).toEqual([]);
    expect(config.fetch).not.toHaveBeenCalled();
  });
});

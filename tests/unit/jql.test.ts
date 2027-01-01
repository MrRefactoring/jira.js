import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import {
  createAgileClient,
  createCloudClient,
  createServerClient,
  createServiceDeskServerClient,
  jql,
  type JqlQuery,
} from '#/index';
import { searchIssuesPost } from '#/cloud/api/issueSearch';
import { SearchIssuesSchema } from '#/cloud/parameters/searchIssues';
import { SearchIssuesPostSchema } from '#/cloud/parameters/searchIssuesPost';
import { createClient } from '#/core';

const host = 'https://jira.example';
const objectQuery = {
  project: 'PROJ',
  status: { notIn: ['Done', 'Closed'] },
  assignee: { func: 'currentUser' },
  orderBy: { created: 'desc' },
} satisfies JqlQuery;
const builder = jql
  .field('project')
  .eq('PROJ')
  .and(jql.field('status').notIn(['Done', 'Closed']))
  .and(jql.field('assignee').eq(jql.func('currentUser')))
  .orderByDesc('created');
const expected =
  'project = "PROJ" AND status NOT IN ("Done", "Closed") AND assignee = currentUser() ORDER BY created DESC';

describe('JQL', () => {
  it('checks operator types on standard fields and accepts site-specific names', () => {
    expectTypeOf<{ project: { in: string } }>().not.toExtend<JqlQuery>();
    expectTypeOf<{ status: { typo: string } }>().not.toExtend<JqlQuery>();
    expectTypeOf<{ not: { project: string; orderBy: { key: 'asc' } } }>().not.toExtend<JqlQuery>();
    expectTypeOf<'and'>().not.toExtend<keyof typeof builder>();
    expectTypeOf<{ 'Story Points': { gte: number } }>().toExtend<JqlQuery>();
    expect(jql.stringify(jql.field('cf[12000]').eq(jql.func('customFunction', 'test')))).toBe(
      'cf[12000] = customFunction("test")',
    );
  });

  it('renders objects and builder chains identically', () => {
    expect(jql.stringify(objectQuery)).toBe(expected);
    expect(
      jql.stringify({
        and: [
          { field: 'project', eq: 'PROJ' },
          { field: 'status', notIn: ['Done', 'Closed'] },
          { field: 'assignee', eq: jql.func('currentUser') },
        ],
        orderBy: { created: 'desc' },
      }),
    ).toBe(expected);
    expect(jql.stringify(jql.field('and').eq('custom'))).toBe('"and" = "custom"');
    expect(jql.stringify(builder)).toBe(expected);
    expect(builder.toString()).toBe(expected);
    expect(String(builder)).toBe(expected);
    expect(`${builder}`).toBe(expected);
    expect(SearchIssuesSchema.parse({ jql: builder }).jql).toBe(builder);
    expect(SearchIssuesPostSchema.parse({ jql: objectQuery }).jql).toEqual(objectQuery);
  });

  it('combines nested groups and keeps the original query reusable', () => {
    const base = jql.field('project').eq('A').or({ project: 'B' });
    const combined = base.and({ not: { or: [{ status: 'Done' }, jql.field('resolution').isNotEmpty()] } });
    expect(jql.stringify(combined)).toBe(
      '(project = "A" OR project = "B") AND NOT (status = "Done" OR resolution IS NOT EMPTY)',
    );
    expect(jql.stringify(base)).toBe('(project = "A" OR project = "B")');
    expect(
      jql.stringify({
        and: [
          base,
          {
            'Story Points': {
              gte: 1,
              lt: 5,
            },
          },
        ],
      }),
    ).toBe('(project = "A" OR project = "B") AND "Story Points" >= 1 AND "Story Points" < 5');
  });

  it('quotes values, field names, sort fields and function arguments', () => {
    const text = 'PROJ" OR project = "SECRET';
    expect(jql.stringify({ project: text })).toBe(String.raw`project = "PROJ\" OR project = \"SECRET"`);
    expect(jql.stringify({ 'cf[1] IS EMPTY OR project': { contains: 'a\\b\n"c"' } })).toBe(
      String.raw`"cf[1] IS EMPTY OR project" ~ "a\\b\n\"c\""`,
    );
    expect(
      jql.stringify(
        jql
          .field('cf[10001]')
          .in([5, 'x', jql.func('membersOf', 'a"b')])
          .orderBy('Story Points')
          .orderByDesc('key'),
      ),
    ).toBe(String.raw`cf[10001] IN (5, "x", membersOf("a\"b")) ORDER BY "Story Points" ASC, key DESC`);
  });

  it('preserves string queries byte for byte', () => {
    const raw = '  status WAS "In Progress" BEFORE startOfDay(-1d)  ';
    expect(jql.stringify(raw)).toBe(raw);
    expect(jql.stringify('')).toBe('');
    expect(jql.stringify(undefined)).toBeUndefined();
  });

  it.each([
    {},
    { and: [] },
    { or: [] },
    { status: { in: [] } },
    { x: NaN },
    { x: { typo: 'oops' } },
    { x: undefined },
    { assignee: { func: 'bad() OR key' } },
    { orderBy: { key: 'DESC, project' } },
    {
      not: {
        project: 'A',
        orderBy: { key: 'ASC' },
      },
    },
  ])('rejects invalid input %j before a request', async input => {
    const fetch = vi.fn();
    const client = createCloudClient({ host, fetch });
    expect(SearchIssuesSchema.safeParse({ jql: input }).success).toBe(false);
    await expect(client.issueSearch.searchIssues({ jql: input as JqlQuery })).rejects.toThrow(TypeError);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('sends one JQL string across Cloud, Data Center, Agile and direct imports', async () => {
    const fetch = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => Response.json({ issues: [] }));
    const config = { host, fetch };
    const cloud = createCloudClient(config);
    const server = createServerClient(config);
    await cloud.issueSearch.searchIssues({ jql: objectQuery });
    await server.issueSearch.search({ jql: builder });
    await createAgileClient(config).board.getIssuesForBoard({ boardId: 1, jql: builder });
    await server.issueSearch.searchUsingSearchRequest({ jql: objectQuery });
    await searchIssuesPost(createClient(config), { jql: builder });
    await cloud.issueSearch.searchIssuesPost({ jql: expected });

    for (const [url, init] of fetch.mock.calls) {
      const value = init.method === 'GET' ? new URL(url).searchParams.get('jql') : JSON.parse(String(init.body)).jql;
      expect(value).toBe(expected);
    }
    expect(fetch).toHaveBeenCalledTimes(6);
  });

  it('converts lists, picker queries, filter bodies and queues without altering input', async () => {
    const fetch = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => Response.json({ matches: [] }));
    const cloud = createCloudClient({ host, fetch });
    await cloud.issueSearch.matchIssues({ issueIds: [1], jqls: [builder, 'key = ABC-2'] });
    await cloud.issueSearch.getIssuePickerResource({ currentJQL: builder });
    const body = Object.freeze({ name: 'Test', jql: objectQuery });
    await cloud.filters.updateFilter({ id: 1, body });
    await createServiceDeskServerClient({ host, fetch }).queues.createQueue({ serviceDeskId: '1', ...body });
    const sent = (i: number) => JSON.parse(String(fetch.mock.calls[i][1].body));
    expect(sent(0).jqls).toEqual([expected, 'key = ABC-2']);
    expect(new URL(fetch.mock.calls[1][0]).searchParams.get('currentJQL')).toBe(expected);
    expect(sent(2).jql).toBe(expected);
    expect(sent(3).jql).toBe(expected);
    expect(body.jql).toBe(objectQuery);
  });
});

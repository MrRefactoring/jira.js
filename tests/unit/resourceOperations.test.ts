import { describe, expect, it, vi } from 'vitest';
import {
  BulkOperationError,
  createCloudClient,
  createServerClient,
  createServiceDeskClient,
  createServiceDeskServerClient,
  createAgileClient,
  createAssetsServerClient,
} from '#/index';

function setup(...responses: unknown[]) {
  const fetch = vi.fn<typeof globalThis.fetch>(async () => {
    if (!responses.length) {
      throw Error('Unexpected request');
    }
    const data = responses.shift();

    return data instanceof Response ? data : Response.json(data);
  });

  return {
    host: 'https://example.atlassian.net',
    fetch,
    retry: { maxAttempts: 1 },
    onSchemaMismatch: 'throw' as const,
  };
}
describe('resource requests', () => {
  it('passes parent IDs without fetching parents', async () => {
    const config = setup({}, {}, {}, {}, {}, {}, []);
    await createCloudClient(config).issue('EX-1').comment('17');
    await createServerClient(config).issue('EX-1').comment('17');
    await createServiceDeskClient(config).request('EX-1').comment(17);
    await createServiceDeskServerClient(config).request('EX-1').comment('17');
    await createAgileClient(config).board(7).sprints();
    await createServerClient(config).sprint(8).issues();
    await createAssetsServerClient(config).schema('9').types();
    expect(config.fetch.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual([
      '/rest/api/3/issue/EX-1/comment/17',
      '/rest/api/2/issue/EX-1/comment/17',
      '/rest/servicedeskapi/request/EX-1/comment/17',
      '/rest/servicedeskapi/request/EX-1/comment/17',
      '/rest/agile/1.0/board/7/sprint',
      '/rest/agile/1.0/sprint/8/issue',
      expect.stringContaining('/objectschema/9/'),
    ]);
  });
  it('composes a lazy JQL search', async () => {
    const config = setup({ issues: [], isLast: true });
    const jira = createCloudClient(config);
    const query = jira.search.where({ project: 'EX' }).and({ status: 'Open' }).orderBy('created', 'desc');
    expect(config.fetch).not.toHaveBeenCalled();
    await query.limit(2);
    expect(JSON.parse(String(config.fetch.mock.calls[0][1]?.body)).jql).toMatch(
      /project.*EX.*AND.*status.*Open.*ORDER BY created DESC/i,
    );
    expect(() => jira.search('project = EX').and({ status: 'Open' })).toThrow('builder');
  });
  it('restores input order and duplicates across chunks', async () => {
    const issues = Array.from({ length: 101 }, (_, i) => ({ key: 'EX-' + (i + 1), id: String(i + 1) }));
    const config = setup({ issues: issues.slice(0, 100).reverse() }, { issues: [issues[100]] });
    const jira = createCloudClient(config);
    const request = jira.issues.getMany([...issues.map(i => i.key), 'ex-1']);
    expect(await request).toEqual([...issues, issues[0]]);
    expect(await request.settled()).toHaveLength(102);
    expect(config.fetch.mock.calls.map(([, init]) => JSON.parse(String(init?.body)).issueIdsOrKeys.length)).toEqual([
      100, 1,
    ]);
  });
  it('resolves moved keys and reports per-item errors on success', async () => {
    const config = setup(
      { issues: [{ key: 'NEW-1' }], issueErrors: [{ id: 'BAD-1', errorMessage: 'missing' }] },
      { issues: [{ key: 'NEW-1' }] },
    );
    const request = createCloudClient(config).issues.getMany(['OLD-1', 'BAD-1']);
    await expect(Promise.resolve(request)).rejects.toBeInstanceOf(BulkOperationError);
    expect(await request.settled()).toMatchObject([
      { status: 'fulfilled', value: { key: 'NEW-1' } },
      { status: 'rejected' },
    ]);
    expect(config.fetch).toHaveBeenCalledTimes(2);
  });
  it('submits once, resumes and reports partial failures', async () => {
    const report = { status: 'COMPLETE', invalidOrInaccessibleIssueCount: 1 };
    const config = setup({ taskId: '42' }, { status: 'RUNNING' }, report, report);
    const jira = createCloudClient(config);
    const task = await jira.bulk.watch({ selectedIssueIdsOrKeys: ['EX-1'] });
    await expect(task.wait({ interval: 0 })).rejects.toMatchObject({ report });
    expect(await jira.bulk.task('42').settled()).toEqual(report);
    expect(config.fetch.mock.calls.map(([, init]) => init?.method)).toEqual(['POST', 'GET', 'GET', 'GET']);
  });
  it('honors Retry-After and stops polling without server cancellation', async () => {
    const config = setup(Response.json({ status: 'RUNNING' }, { headers: { 'Retry-After': '60' } }));
    const task = createCloudClient(config).bulk.task('42');
    const controller = new AbortController();
    const pages = task.progress({ interval: 0, signal: controller.signal });
    await pages.next();
    const next = pages.next();
    await new Promise(resolve => setTimeout(resolve, 10));
    controller.abort();
    await expect(next).rejects.toMatchObject({ name: 'AbortError' });
    expect(config.fetch).toHaveBeenCalledTimes(1);
  });
});

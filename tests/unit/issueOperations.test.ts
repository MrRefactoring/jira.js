import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { createCloudClient, createServerClient, IssueRefreshError, SequenceError } from '#/index';

const key = 'EX-1';
const issue = { key, fields: { summary: 'Next' } };
function setup(...responses: unknown[]) {
  const fetch = vi.fn<typeof globalThis.fetch>(async () => {
    if (!responses.length) {
      throw Error('Unexpected request');
    }
    const data = responses.shift();

    if (data instanceof Response) {
      return data;
    }

    return data === undefined ? new Response(null, { status: 204 }) : Response.json(data);
  });

  return {
    host: 'https://example.atlassian.net',
    fetch,
    retry: { maxAttempts: 1 },
    onSchemaMismatch: 'throw' as const,
  };
}
const failure = () => Response.json({ errorMessages: ['bad'] }, { status: 400 });

describe('issue operations', () => {
  it('accepts named and positional arguments without replacing existing methods', () => {
    const jira = createServerClient(setup());
    expect(jira.issue.setSummary({ issueIdOrKey: key, summary: 'Next' }).build()).toEqual(
      jira.issue.setSummary(key, 'Next').build(),
    );
    expect(jira.issue.addLabels({ issueIdOrKey: key, labels: ['a', 'b'] }).build()).toEqual(
      jira.issues(key).addLabels('a', 'b').build(),
    );
    expect(jira.issues.assign).not.toBe(jira.issue.assign);
  });

  it('keeps reference reads fresh, writes once and combines compatible edits', async () => {
    const config = setup(issue, issue, undefined, issue, undefined);
    const jira = createCloudClient(config);
    const ref = jira.issues(key);
    expect(typeof jira.issues.getIssue).toBe('function');
    expect(await ref).toEqual(issue);
    expect(await ref.get()).toEqual(issue);
    const base = ref.setSummary('Next');
    const edit = base.addLabels('one', 'two').removeLabels('old').setPriority('High');
    expect(base.build()).toEqual({ fields: { summary: 'Next' } });
    expect(() => edit.setLabels('conflict')).toThrow('Conflicting');
    expect(config.fetch).toHaveBeenCalledTimes(2);
    expect(await Promise.all([edit, edit])).toEqual([issue, issue]);
    expect(await edit).toEqual(issue);
    expect(config.fetch).toHaveBeenCalledTimes(4);
    expect(JSON.parse(String(config.fetch.mock.calls[2][1]?.body))).toEqual({
      fields: {
        summary: 'Next',
        priority: { name: 'High' },
      },
      update: { labels: [{ add: 'one' }, { add: 'two' }, { remove: 'old' }] },
    });
    await edit.clone().withoutResult();
    expect(config.fetch).toHaveBeenCalledTimes(5);
  });
  it('uses the created key and supports selecting the refreshed fields', async () => {
    const config = setup({ id: '1', key }, issue);
    const jira = createServerClient(config);
    const created = await jira.issues.create({ fields: { summary: 'Next' } }).select('summary');
    expectTypeOf<keyof NonNullable<typeof created.fields>>().toEqualTypeOf<'summary'>();
    expect(created.key).toBe(key);
    expect(String(config.fetch.mock.calls[1][0])).toContain('/issue/EX-1?fields=summary');
  });
  it('retries only the failed read and shares the rejection', async () => {
    const config = setup(undefined, failure(), issue);
    const edit = createCloudClient(config).issue(key).setSummary('x');
    const error = await Promise.resolve(edit).catch((cause: unknown) => cause);
    expect(error).toBeInstanceOf(IssueRefreshError);
    await expect(Promise.resolve(edit)).rejects.toBe(error);
    expect(await (error as IssueRefreshError).refresh()).toEqual(issue);
    expect(config.fetch.mock.calls.map(([, init]) => init?.method)).toEqual(['PUT', 'GET', 'GET']);
  });
  it('runs a sequence in order with one refresh', async () => {
    const config = setup(undefined, undefined, issue);
    const ref = createCloudClient(config).issue(key);
    const result = await ref.sequence(ref.assign('user'), ref.transition('5'));
    expect(result.key).toBe(key);
    expect(config.fetch.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual([
      '/rest/api/3/issue/EX-1/assignee',
      '/rest/api/3/issue/EX-1/transitions',
      '/rest/api/3/issue/EX-1',
    ]);
  });
  it('reports the failed step and continues only in settled mode', async () => {
    const config = setup(undefined, failure(), failure(), undefined);
    const ref = createCloudClient(config).issue(key);
    const result = ref.sequence(ref.vote(), ref.assign('user'), ref.transition('4'));
    const error = await Promise.resolve(result).catch((cause: unknown) => cause);
    expect(error).toBeInstanceOf(SequenceError);
    expect(error).toMatchObject({ operation: 'assign', index: 1, completed: [undefined] });
    const settled = await ref.sequence(ref.vote(), ref.unvote()).settled();
    expectTypeOf(settled).toEqualTypeOf<readonly [PromiseSettledResult<void>, PromiseSettledResult<void>]>();
    expect(settled.map(item => item.status)).toEqual(['rejected', 'fulfilled']);
    expect(config.fetch).toHaveBeenCalledTimes(4);
  });
  it('does not start an aborted sequence or an unsafe board estimate', async () => {
    const config = setup({
      estimation: {
        type: 'field',
        field: { fieldId: 'timeoriginalestimate' },
      },
    });
    const ref = createCloudClient(config).issue(key);
    const signal = AbortSignal.abort(new Error('stop'));
    await expect(ref.sequence(ref.vote()).settled({ signal })).rejects.toBe(signal.reason);
    await expect(ref.setStoryPoints(8, 1).withoutResult()).rejects.toThrow('Story Points');
    expect(config.fetch).toHaveBeenCalledTimes(1);
  });
});

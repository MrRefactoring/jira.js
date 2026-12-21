import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { createAgileClient, createCloudClient, createServerClient } from '#/index';
import type { Issue } from '#/cloud/models';
import { getIssue } from '#/server';

function config(body: unknown) {
  return {
    host: 'https://example.atlassian.net',
    fetch: vi.fn<typeof globalThis.fetch>(async () => Response.json(body)),
    onSchemaMismatch: 'throw' as const,
  };
}

const issueIdOrKey = 'EX-1';

describe('issue field selections', () => {
  it('narrows literal and CSV fields without changing the request', async () => {
    const body = { fields: { summary: 'Task' }, renderedFields: { summary: 'Task' } };
    const settings = config(body);
    const jira = createCloudClient(settings);
    const item = await jira.issues.getIssue({ issueIdOrKey, fields: ['summary'], expand: ['renderedFields'] });
    expectTypeOf(item.fields?.summary).toEqualTypeOf<string | undefined>();
    expectTypeOf<NonNullable<typeof item.fields>>().not.toHaveProperty('priority');
    expectTypeOf<NonNullable<typeof item.renderedFields>>().not.toHaveProperty('priority');
    expect(item).toEqual(body);
    const csv = await jira.issues.getIssue({ issueIdOrKey, fields: 'summary, priority' });
    expect(csv).toEqual(body);
    expectTypeOf<keyof NonNullable<typeof csv.fields>>().toEqualTypeOf<'summary' | 'priority'>();
    expect(new URL(String(settings.fetch.mock.calls[1][0])).searchParams.get('fields')).toBe('summary, priority');
  });

  it('preserves the full result for dynamic and absent selections', async () => {
    const jira = createCloudClient(config({}));
    const fields: string[] = ['summary'];
    expectTypeOf(await jira.issues.getIssue({ issueIdOrKey, fields })).toEqualTypeOf<Issue>();
    expectTypeOf(await jira.issues.getIssue({ issueIdOrKey })).toEqualTypeOf<Issue>();
    const all = await jira.issues.getIssue({ issueIdOrKey, fields: '*all' });
    expectTypeOf(all.fields).toEqualTypeOf<Issue['fields']>();
  });

  it('removes explicitly excluded properties from a wildcard selection', async () => {
    const result = await createServerClient(config({})).issues.getIssue({
      issueIdOrKey,
      fields: ['*navigable', '-description'],
    });
    expectTypeOf(result.fields?.summary).toEqualTypeOf<string | undefined>();
    expectTypeOf<NonNullable<typeof result.fields>>().not.toHaveProperty('description');
  });

  it('accepts readonly tuples and projects search pages and iterator items alike', async () => {
    const fields = ['summary'] as const;
    const settings = config({ issues: [{ fields: { summary: 'Task' } }], isLast: true });
    const request = createCloudClient(settings).issueSearch.searchIssuesPost({ jql: 'project = EX', fields });
    const page = await request;
    const first = await request.first();
    expect(first).toEqual(page.issues?.[0]);
    expectTypeOf(first).toEqualTypeOf<NonNullable<typeof page.issues>[number] | undefined>();
    expectTypeOf(first?.fields?.summary).toEqualTypeOf<string | undefined>();
    expectTypeOf<keyof NonNullable<NonNullable<typeof first>['fields']>>().toEqualTypeOf<'summary'>();
    expect(first?.fields?.summary).toBe('Task');
    expect(settings.fetch).toHaveBeenCalledTimes(1);
  });

  it('matches versioned responses in Cloud, Data Center and the flat API', async () => {
    const expand = ['versionedRepresentations', 'renderedFields'] as const;
    const params = { issueIdOrKey, fields: ['summary'] as const, expand };
    const cloud = await createCloudClient(config({})).issues.getIssue(params);
    const server = await createServerClient(config({ fields: null })).issues.getAgileIssue(params);
    expectTypeOf(cloud.fields).toBeUndefined();
    expectTypeOf(server.fields).toEqualTypeOf<null | undefined>();
    expectTypeOf<keyof NonNullable<typeof server.versionedRepresentations>>().toEqualTypeOf<'summary'>();
    const client = { host: 'https://example.test', sendRequest: async <T>() => ({ fields: null }) as T };
    const flat = await getIssue(client, { ...params, expand: 'versionedRepresentations, renderedFields' });
    expectTypeOf(flat.fields).toEqualTypeOf<null | undefined>();
    expect(flat.fields).toBeNull();
  });

  it('selects keys on Agile issue responses', async () => {
    const body = { id: '1', key: issueIdOrKey, self: 'https://example.test/1', fields: { summary: 'Task' } };
    const item = await createAgileClient(config(body)).issue.getIssue({ issueIdOrKey, fields: ['summary'] });
    expectTypeOf<keyof NonNullable<typeof item.fields>>().toEqualTypeOf<'summary'>();
    expect(item.fields?.summary).toBe('Task');
  });
});

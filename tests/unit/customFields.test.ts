import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { createCloudClient, createServerClient, CustomFieldResolutionError, type CustomField } from '#/index';

const host = 'https://example.atlassian.net';
const point = { id: 'customfield_10', name: 'Story Points', schema: { type: 'number' } };
type Fields = { storyPoints: CustomField<number | null, number>; owner: CustomField<string, { id: string }> };
function setup(...results: unknown[]) {
  const fetch = vi.fn<typeof globalThis.fetch>(async () => {
    if (!results.length) {
      throw Error('Unexpected request');
    }
    const result = results.shift();

    if (result instanceof Error) {
      throw result;
    }

    return result === undefined ? new Response(null, { status: 204 }) : Response.json(result);
  });

  return { host, fetch, onSchemaMismatch: 'throw' as const };
}

describe('custom fields', () => {
  it('maps selected IDs without metadata and exposes a live non-enumerable alias', async () => {
    const data = { fields: { customfield_10: 5 } };
    const config = setup(data);
    const jira = createCloudClient<Fields>({
      ...config,
      customFields: {
        storyPoints: point.id,
        owner: 'Owner',
      },
    });
    const result = await jira.issues.getIssue({ issueIdOrKey: 'EX-1', fields: ['storyPoints'] });
    expectTypeOf(result.fields?.storyPoints).toEqualTypeOf<number | null | undefined>();
    expectTypeOf<NonNullable<typeof result.fields>>().not.toHaveProperty('owner');
    expect(result.fields?.storyPoints).toBe(5);
    expect(JSON.stringify(result)).toBe(JSON.stringify(data));
    result.fields!.storyPoints = 9;
    expect(JSON.parse(JSON.stringify(result)).fields.customfield_10).toBe(9);
    expect(config.fetch).toHaveBeenCalledTimes(1);
    expect(new URL(String(config.fetch.mock.calls[0][0])).searchParams.get('fields')).toBe(point.id);
  });

  it('translates write fields, operations and bulk updates and rejects conflicts', async () => {
    const config = setup(undefined, undefined, {});
    const jira = createCloudClient<Fields>({
      ...config,
      customFields: {
        storyPoints: point.id,
        owner: 'customfield_12',
      },
    });
    const input = {
      issueIdOrKey: 'EX-1',
      fields: {
        storyPoints: 8,
        owner: { id: '1' },
      },
    };
    await jira.issues.editIssue(input);
    await jira.issues.editIssue({ issueIdOrKey: 'EX-1', update: { storyPoints: [{ set: 3 }] } });
    await jira.issues.createIssues({ issueUpdates: [{ fields: input.fields }] });
    expectTypeOf<NonNullable<Parameters<typeof jira.issues.editIssue>[0]['fields']>['storyPoints']>().toEqualTypeOf<
      number | undefined
    >();
    expect(input.fields.storyPoints).toBe(8);
    const bodies = config.fetch.mock.calls.map(([, options]) => JSON.parse(String(options?.body)));
    expect(bodies[0].fields).toEqual({ customfield_10: 8, customfield_12: { id: '1' } });
    expect(bodies[1].update).toEqual({ customfield_10: [{ set: 3 }] });
    expect(bodies[2].issueUpdates[0].fields).toEqual(bodies[0].fields);
    await expect(
      jira.issues.editIssue({
        ...input,
        fields: {
          ...input.fields,
          customfield_10: 4,
        },
      }),
    ).rejects.toMatchObject({ reason: 'conflict' });
    expect(config.fetch).toHaveBeenCalledTimes(3);
  });

  it('shares discovery, resolves builder and object JQL, preserves text and refreshes', async () => {
    const config = setup([point], { issues: [{ fields: { customfield_10: 3 } }], isLast: true }, [point]);
    const jira = createCloudClient<Fields>({
      ...config,
      customFields: {
        storyPoints: { autoDiscover: true },
        owner: 'customfield_11',
      },
    });
    const expression = jira.jql.field('storyPoints').gte(2);
    expectTypeOf(jira.jql.field('storyPoints')).not.toHaveProperty('contains');
    expect(await Promise.all([jira.jql.resolve(expression), jira.jql.resolve({ storyPoints: 3 })])).toEqual([
      'cf[10] >= 2',
      'cf[10] = 3',
    ]);
    expect(await jira.jql.resolve('storyPoints = 2')).toBe('storyPoints = 2');
    const issue = await jira.search(expression.orderByDesc('storyPoints')).select('storyPoints').first();
    expectTypeOf(issue?.fields?.storyPoints).toEqualTypeOf<number | null | undefined>();
    expect(issue?.fields?.storyPoints).toBe(3);
    expect(JSON.parse(String(config.fetch.mock.calls[1][1]?.body)).jql).toBe('cf[10] >= 2 ORDER BY cf[10] DESC');
    jira.customFields.refresh();
    expect(await jira.customFields.resolve('storyPoints')).toBe(point.id);
    expect(config.fetch).toHaveBeenCalledTimes(3);
  });

  it('uses the board to disambiguate and does not infer a unit for boardEstimate', async () => {
    const config = setup(
      {
        estimation: {
          type: 'field',
          field: { fieldId: 'customfield_11' },
        },
      },
      [point, { ...point, id: 'customfield_11' }],
    );
    const jira = createServerClient({
      ...config,
      customFields: {
        storyPoints: {
          autoDiscover: true,
          boardId: 1,
        },
        boardEstimate: {
          autoDiscover: true,
          boardId: 1,
        },
        other: 'Story Points',
      },
    });
    expect(await jira.customFields.resolve('storyPoints')).toBe('customfield_11');
    expect(await jira.customFields.resolve('boardEstimate')).toBe('customfield_11');
    await expect(jira.customFields.resolve('other')).rejects.toBeInstanceOf(CustomFieldResolutionError);
    expect(config.fetch).toHaveBeenCalledTimes(2);
  });

  it('does not cache failed requests and supports disabling the cache', async () => {
    const config = setup(new Error('offline'), [point], [point]);
    const jira = createCloudClient({
      ...config,
      retry: { maxAttempts: 1 },
      customFieldCache: false,
      customFields: { points: 'Story Points' },
    });
    await expect(jira.customFields.resolve('points')).rejects.toBeDefined();
    expect(await jira.customFields.resolve('points')).toBe(point.id);
    expect(await jira.customFields.resolve('points')).toBe(point.id);
    expect(config.fetch).toHaveBeenCalledTimes(3);
  });
});

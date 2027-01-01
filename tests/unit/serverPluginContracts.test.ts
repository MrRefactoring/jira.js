import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { createServerClient } from '#/server';
import type { WebhookInvocation, WebhookTransition } from '#/server/models';

function connect(...responses: Response[]) {
  const fetch = vi.fn<typeof globalThis.fetch>(async () => responses.shift()!);
  const jira = createServerClient({ host: 'https://jira.example/context', fetch, onSchemaMismatch: 'throw' });
  const url = (index: number) => new URL(String(fetch.mock.calls[index]![0]));
  const init = (index: number) => fetch.mock.calls[index]![1]!;

  return { jira, url, init };
}

describe('Data Center development status', () => {
  it('preserves summary categories and integration-specific fields', async () => {
    const body = {
      errors: [],
      summary: {
        pullrequest: {
          overall: {
            count: 2,
            state: 'OPEN',
            vendor: true,
          },
        },
      },
    };
    const { jira, url } = connect(Response.json(body));
    const result = await jira.developmentStatus.getIssueDevelopmentStatusSummary({ issueId: '9007199254740993' });

    expect(result).toEqual(body);
    expectTypeOf(result.summary?.pullrequest?.overall?.count).toEqualTypeOf<number | undefined>();
    expect(url(0).pathname).toBe('/context/rest/dev-status/1.0/issue/summary');
    expect(url(0).searchParams.get('issueId')).toBe('9007199254740993');
  });

  it('repeats query values and keeps application link IDs in one segment', async () => {
    const { jira, url } = connect(Response.json({}), Response.json({ data: [] }), Response.json([]));
    await jira.developmentStatus.refreshIssueDevelopmentSummaries({ issueId: ['10', '20'] });
    await jira.developmentStatus.getProviderAuthenticationStatus({ applicationType: ['stash', 'github'] });
    await jira.developmentStatus.getBuildTriggerEnvironments({ appLinkId: 'a/b' });

    expect(url(0).searchParams.getAll('issueId')).toEqual(['10', '20']);
    expect(url(1).searchParams.getAll('applicationType')).toEqual(['stash', 'github']);
    expect(url(2).pathname).toContain('/apps/a%2Fb/environments');
  });

  it('sends the provider notification as JSON and reads its plain text acknowledgement', async () => {
    const { jira, init } = connect(new Response('OK', { headers: { 'Content-Type': 'text/plain' } }));
    const body = { issueKeys: ['TEST-1'], sourceId: 'test', sourceUrl: 'https://git.example' };
    const result = await jira.developmentStatus.updateDevelopmentSummaryFromWebhook(body);

    expect(result).toBe('OK');
    expect(init(0).method).toBe('POST');
    expect(new Headers(init(0).headers).get('accept')).toBe('text/plain');
    expect(JSON.parse(String(init(0).body))).toEqual(body);
  });

  it('keeps summary maintenance parameters in the query and Labs settings in the body', async () => {
    const { jira, url, init } = connect(new Response(null), new Response(null), new Response(null, { status: 204 }));
    await jira.developmentStatus.startDevelopmentSummaryMigration();
    await jira.developmentStatus.deleteDevelopmentSummary({ issueId: '123', providerKey: 'a+b' });
    await jira.developmentStatus.updateLabsOptIn({ optedIn: false });

    expect(init(0).method).toBe('POST');
    expect(init(1).method).toBe('POST');
    expect(Object.fromEntries(url(1).searchParams)).toEqual({ issueId: '123', providerKey: 'a+b' });
    expect(init(2).method).toBe('PUT');
    expect(JSON.parse(String(init(2).body))).toEqual({ optedIn: false });
  });
});

describe('Data Center webhook history', () => {
  it('returns workflow links and distinguishes a delivery from an empty history', async () => {
    const links = [{ workflow: 'Default', transition: 'Resolve' }];
    const delivery = {
      id: 'delivery',
      event: 'jira:issue_created',
      result: {
        outcome: 'SUCCESS',
        statusCode: 200,
      },
    };
    const { jira, url } = connect(Response.json(links), Response.json(delivery), new Response(null, { status: 204 }));
    const transitions = await jira.webhooks.getWebhookTransitions({ webhookId: 7, statistics: false });
    const latest = await jira.webhooks.getLatestWebhookInvocation({
      webhookId: 7,
      event: delivery.event,
      outcome: ['SUCCESS', 'FAILURE'],
    });

    expectTypeOf(transitions).toEqualTypeOf<WebhookTransition[]>();
    expectTypeOf(latest).toEqualTypeOf<WebhookInvocation | undefined>();
    expect(transitions).toEqual(links);
    expect(latest).toEqual(delivery);
    expect(url(0).searchParams.get('statistics')).toBe('false');
    expect(url(1).searchParams.getAll('outcome')).toEqual(['SUCCESS', 'FAILURE']);
    expect(url(1).searchParams.get('event')).toBe(delivery.event);
    await expect(jira.webhooks.getLatestWebhookInvocation({ webhookId: 7 })).resolves.toBeUndefined();
  });

  it('sends event filters, statistics flags and explicit false values', async () => {
    const hook = { id: 2, name: 'hook', url: 'https://hooks.example' };
    const { jira, url, init } = connect(Response.json([]), Response.json(hook), Response.json({}), Response.json(hook));
    await jira.webhooks.getWebhooks({ event: ['a', 'b'] });
    await jira.webhooks.getWebhook({ webhookId: 2, statistics: true });
    await jira.webhooks.getWebhookStatistics({ webhookId: 2, event: 'a' });
    await jira.webhooks.updateWebhook({ webhookId: 2, name: hook.name, url: hook.url, active: false });

    expect(url(0).searchParams.getAll('event')).toEqual(['a', 'b']);
    expect(url(1).searchParams.get('statistics')).toBe('true');
    expect(url(2).searchParams.get('event')).toBe('a');
    expect(JSON.parse(String(init(3).body)).active).toBe(false);
  });
});

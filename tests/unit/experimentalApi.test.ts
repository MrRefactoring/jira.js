import { describe, expect, it, vi } from 'vitest';
import type { SetContextDefaultValues } from '#/cloud/parameters/setContextDefaultValues';
import { createCloudClient } from '#/cloud/createCloudClient';
import { createServiceDeskClient } from '#/serviceDesk/createServiceDeskClient';

const host = 'https://example.atlassian.net';

describe('Experimental API requests', () => {
  it('opts into experimental JSM methods without changing the next stable request', async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => Response.json({}));
    const { servicedesk } = createServiceDeskClient({ host, fetch, onSchemaMismatch: 'silent' });
    const params = { serviceDeskId: '4' };

    await servicedesk.getCustomers(params);
    await servicedesk.getServiceDeskById(params);

    const headers = fetch.mock.calls.map(([, options]) => new Headers(options?.headers).get('X-ExperimentalApi'));
    expect(headers).toEqual(['opt-in', null]);
  });

  it('sends Agents searches through the Cloud client without the JSM header', async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => Response.json({ workItems: [] }));
    const { agents } = createCloudClient({ host, fetch, onSchemaMismatch: 'throw' });
    const params = { workItems: [{ issueIdOrKey: 'TEST-1', limit: 3 }] };

    await expect(agents.searchAgentSessions(params)).resolves.toEqual({ workItems: [] });
    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      `${host}/rest/api/3/agents/sessions/search`,
      expect.objectContaining({ method: 'POST', body: JSON.stringify(params) }),
    );
    expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).has('X-ExperimentalApi')).toBe(false);
  });

  it('passes the repository lookup and selection to the requested agent session', async () => {
    const response = { issueKey: 'TEST-1', conversationId: 'session' };
    const fetch = vi.fn<typeof globalThis.fetch>(async () => Response.json(response));
    const { agents } = createCloudClient({ host, fetch, onSchemaMismatch: 'throw' });
    const result = await agents.getRepositories({
      issueIdOrKey: 'TEST-1',
      conversationId: 'session',
      repositorySearch: 'org/repo',
      selectedRepositoryId: '42',
    });

    expect(result).toEqual(response);
    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      `${host}/rest/api/3/issue/TEST-1/agents/sessions/session/repositories?repositorySearch=org%2Frepo&selectedRepositoryId=42`,
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('rejects legacy defaults before sending an incomplete update', async () => {
    const fetch = vi.fn<typeof globalThis.fetch>();
    const { issueCustomFieldContexts } = createCloudClient({ host, fetch });
    const fieldId = 'customfield_1';
    const legacy = { fieldId, defaultValues: [{ contextId: 1 }] };
    const types = {
      fieldId,
      contextId: 1,
      issueTypeIds: ['3'],
      defaultValue: {
        type: 'text',
        value: 'test',
      },
    };

    for (const input of [legacy, { ...legacy, contexts: [] }, { fieldId }]) {
      await expect(issueCustomFieldContexts.setContextDefaultValues(input as SetContextDefaultValues)).rejects.toThrow(
        /contexts array.*defaultValues/,
      );
    }
    await expect(issueCustomFieldContexts.addIssueTypesToContext(types)).rejects.toThrow(
      /defaultValue.*setContextDefaultValues/,
    );
    expect(fetch).not.toHaveBeenCalled();
  });

  it('adds issue types without setting defaults', async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => new Response(null, { status: 204 }));
    const { issueCustomFieldContexts } = createCloudClient({ host, fetch });

    await issueCustomFieldContexts.addIssueTypesToContext({
      fieldId: 'customfield_1',
      contextId: 1,
      issueTypeIds: ['3'],
    });

    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      `${host}/rest/api/3/field/customfield_1/context/1/issuetype`,
      expect.objectContaining({ method: 'PUT', body: JSON.stringify({ issueTypeIds: ['3'] }) }),
    );
  });

  it('groups updates by context in the new experimental request body', async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => new Response(null, { status: 204 }));
    const { issueCustomFieldContexts } = createCloudClient({ host, fetch });
    const contexts = [{ contextId: 1, defaultValues: [{ issueTypeId: '3', operation: 'removeOverride' as const }] }];

    await issueCustomFieldContexts.setContextDefaultValues({ fieldId: 'customfield_1', contexts });

    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      `${host}/rest/api/3/field/customfield_1/context/defaultValues`,
      expect.objectContaining({ method: 'PUT', body: JSON.stringify({ contexts }) }),
    );
  });
});

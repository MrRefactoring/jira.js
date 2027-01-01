import { expect, expectTypeOf, it, vi } from 'vitest';
import { createCloudClient } from '#/index';
import { SoftwareIssueResultsSchema, type SoftwareIssueResults } from '#/agile/models';
import {
  IssueSchema,
  WorkflowDocumentDTOSchema,
  WorkflowHistoryItemDTOSchema,
  WorkflowUpdateSchema,
} from '#/cloud/models';
import { RoleActorSchema, RemoteIssueLinkCreateOrUpdateResponseSchema } from '#/server/models';
import {
  PortalSchema,
  SoftwareInfoSchema,
  RequestTypeFieldSchema,
  RequestTypeFieldValueSchema,
} from '#/serviceDeskServer/models';
import type { IssueWebhookPayload } from '#/webhooks';

const host = 'https://example.atlassian.net';
const auth = { type: 'bearer' as const, token: 'token' };

it('sends notifyUsers=false only in the query, including wiki markup writes', async () => {
  const issue = { id: '1', key: 'EX-1', self: host };
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockResolvedValueOnce(Response.json(issue))
    .mockResolvedValueOnce(Response.json(issue))
    .mockResolvedValueOnce(Response.json({ issues: [issue] }))
    .mockImplementation(async () => new Response(null, { status: 204 }));
  const { issues } = createCloudClient({ host, auth, fetch });
  const notifyUsers = false;
  const fields = { description: 'h1. Wiki' };
  const params = { issueIdOrKey: issue.key, notifyUsers };
  await issues.createIssue({ notifyUsers, fields: { summary: 'Test' } });
  await issues.createIssue({ notifyUsers, fields });
  await issues.createIssues({ notifyUsers, issueUpdates: [] });
  await issues.assignIssue({ ...params, accountId: 'a' });
  await issues.doTransition({ ...params, transition: { id: '5' } });
  await issues.doTransition({ ...params, fields, transition: { id: '5' } });
  await issues.deleteIssue(params);
  expect(
    fetch.mock.calls.map(([input, init]) => {
      const url = new URL(String(input));
      expect(url.searchParams.get('notifyUsers')).toBe('false');
      expect(String(init?.body)).not.toContain('notifyUsers');
      return url.pathname;
    }),
  ).toEqual([
    '/rest/api/3/issue',
    '/rest/api/2/issue',
    '/rest/api/3/issue/bulk',
    '/rest/api/3/issue/EX-1/assignee',
    '/rest/api/3/issue/EX-1/transitions',
    '/rest/api/2/issue/EX-1/transitions',
    '/rest/api/3/issue/EX-1',
  ]);
});

it('accepts an omitted Software cursor and keeps the public schema bidirectional', () => {
  const page: SoftwareIssueResults = { isLast: true, issues: [] };
  expect(SoftwareIssueResultsSchema.parse(page)).toStrictEqual(page);
  expect(SoftwareIssueResultsSchema.parse({ ...page, nextPageToken: null }).nextPageToken).toBeUndefined();
  expect(SoftwareIssueResultsSchema.encode(page)).toStrictEqual(page);
  const more = { ...page, isLast: false, nextPageToken: 'next' };
  expect(SoftwareIssueResultsSchema.encode(more)).toStrictEqual(more);
});

it('reads the archive actor in issue responses and webhooks', () => {
  const softArchived = {
    isArchived: true,
    archivedBy: {
      accountId: '42',
      emailAddress: null,
      timeZone: null,
    },
  };
  const issue = IssueSchema.parse({ id: '1', key: 'EX-1', self: host, fields: { softArchived } });
  expect(issue.fields?.softArchived).toEqual(softArchived);
  expectTypeOf(issue.fields?.softArchived?.archivedBy?.emailAddress).toEqualTypeOf<string | null | undefined>();
  const account = (payload: IssueWebhookPayload) => payload.issue?.fields?.softArchived?.archivedBy?.accountId;
  expectTypeOf(account).returns.toEqualTypeOf<string | undefined>();
});

it('separates the workflow update text from optional version history metadata', () => {
  const changeSummary = { summary: 'x'.repeat(2048), fromVersion: 1, writtenAt: '2026-12-21T00:00:00Z' };
  const update = { id: '1', version: {}, transitions: [], statuses: [], changeSummary: changeSummary.summary };
  expect(WorkflowUpdateSchema.parse(update)).toEqual(update);
  expect(WorkflowUpdateSchema.safeParse({ ...update, changeSummary: update.changeSummary + 'x' }).success).toBe(false);
  expect(WorkflowHistoryItemDTOSchema.parse({ isIntermediate: true }).changeSummary).toBeUndefined();
  expect(WorkflowHistoryItemDTOSchema.parse({ changeSummary }).changeSummary).toEqual(changeSummary);
  expect(WorkflowDocumentDTOSchema.parse({ changeSummary }).changeSummary).toEqual(changeSummary);
});

it('preserves server errors on JQL match, property writes and oversized issues', async () => {
  const body = { errorMessages: ['limit exceeded'] };
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockResolvedValueOnce(Response.json(body, { status: 400 }))
    .mockResolvedValueOnce(Response.json(body, { status: 400 }))
    .mockResolvedValueOnce(Response.json(body, { status: 413 }));
  const jira = createCloudClient({ host, auth, fetch });
  await expect(jira.issueSearch.matchIssues({ issueIds: [1], jqls: ['project = EX'] })).rejects.toMatchObject({
    status: 400,
    body,
  });
  await expect(
    jira.issueProperties.setIssueProperty({ issueIdOrKey: 'EX-1', propertyKey: 'x', body: {} }),
  ).rejects.toMatchObject({ status: 400, body });
  await expect(jira.issues.createIssue({ fields: { summary: 'Test' } })).rejects.toMatchObject({ status: 413, body });
});

it('accepts both Data Center link keys and nested request choices', () => {
  const link = { self: host };

  for (const schema of [PortalSchema, SoftwareInfoSchema]) {
    expect(schema.parse({ _links: link })._links).toEqual(link);
    expect(schema.parse({ get_links: link }).get_links).toEqual(link);
  }
  const element = RequestTypeFieldSchema.shape.validValues.unwrap().element;
  expectTypeOf(element).toEqualTypeOf<typeof RequestTypeFieldValueSchema>();
  expect(element).toBe(RequestTypeFieldValueSchema);
  const choice = element.parse({ value: 'one', children: [{ value: 'two' }] });
  expect(choice.children?.[0].value).toBe('two');
  expect(RoleActorSchema.parse({ id: 1, type: 'user', displayName: 'User' }).displayName).toBe('User');
  expect(RemoteIssueLinkCreateOrUpdateResponseSchema.parse({ id: 1, self: host }).self).toBe(host);
});

import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { CloudClient } from '#/cloud/createCloudClient';
import { getCloudClient } from '../setup/client';
import { ResourceTracker } from '../setup/resources';
import { createTestIssue, TEST_PROJECT_KEY, type TestIssue } from '../setup/fixtures';
import { testName } from '../helpers/naming';
import { waitFor } from '../helpers/poll';

/**
 * Live suite for the `issueSearch` API (`searchIssues`, `searchIssuesPost`,
 * `countIssues`, `matchIssues`, `getIssuePickerResource`).
 *
 * Search is the one part of Jira that is emphatically *not* read-your-write: an issue exists the moment it is created
 * but reaches the index a moment later. Worse, the visibility is not monotonic — an issue that the index has already
 * returned once can briefly disappear from it again under load, which is how this suite earned three intermittent
 * failures before every read of the index was made to poll rather than trusting a single warm-up in `beforeAll`.
 *
 * The other thing this file pins is the field-selection contract, which surprises people: without an explicit
 * `fields`, search answers with ids and nothing else.
 */
describe('Jira Cloud — issueSearch (live)', () => {
  const tracker = new ResourceTracker();
  let client: CloudClient;
  let issue: TestIssue;
  const summary = testName('searchable');

  beforeAll(async () => {
    client = getCloudClient();
    issue = await createTestIssue(client, tracker, { summary });

    await waitFor(
      () => client.issueSearch.searchIssues({ jql: `key = ${issue.key}` }),
      result => (result.issues?.length ?? 0) > 0,
      { maxAttempts: 10 },
    );
  });

  afterAll(() => tracker.cleanup());

  it('returns ids alone when no fields are requested', async () => {
    const result = await waitFor(
      () => client.issueSearch.searchIssues({ jql: `key = ${issue.key}` }),
      found => (found.issues?.length ?? 0) > 0,
    );

    expect(result.issues).toHaveLength(1);
    expect(result.issues![0]!.id).toBe(issue.id);
    expect(result.issues![0]!.fields).toBeUndefined();
  });

  it('returns exactly the fields asked for', async () => {
    const result = await waitFor(
      () =>
        client.issueSearch.searchIssues({
          jql: `key = ${issue.key}`,
          fields: ['summary'],
        }),
      found => (found.issues?.length ?? 0) > 0,
    );

    const fields = result.issues![0]!.fields as Record<string, unknown>;

    expect(fields.summary).toBe(summary);
    expect(Object.keys(fields)).toEqual(['summary']);
  });

  it('finds the issue by text, not only by key', async () => {
    const result = await waitFor(
      () =>
        client.issueSearch.searchIssues({
          jql: `project = ${TEST_PROJECT_KEY} AND summary ~ "searchable"`,
          fields: ['summary'],
        }),
      found => (found.issues ?? []).some(row => row.id === issue.id),
      { maxAttempts: 10 },
    );

    expect(result.issues!.some(row => row.id === issue.id)).toBe(true);
  });

  it('pages with a token rather than an offset', async () => {
    const other = await createTestIssue(client, tracker);
    const query = {
      jql: {
        key: { in: [issue.key, other.key] },
        orderBy: { key: 'asc' },
      },
      maxResults: 1,
    } as const;

    const { firstPage, secondPage } = await waitFor(
      async () => {
        const firstPage = await client.issueSearch.searchIssues(query);
        const secondPage = firstPage.nextPageToken
          ? await client.issueSearch.searchIssues({ ...query, nextPageToken: firstPage.nextPageToken })
          : undefined;

        return { firstPage, secondPage };
      },
      pages => pages.secondPage?.issues?.length === 1,
    );

    expect(firstPage.issues?.map(row => row.id)).toEqual([issue.id]);
    expect(secondPage?.issues?.map(row => row.id)).toEqual([other.id]);
  });

  it('counts matches without returning them', async () => {
    const count = await waitFor(
      () => client.issueSearch.countIssues({ jql: `key = ${issue.key}` }),
      result => result.count === 1,
    );

    expect(count.count).toBe(1);
  });

  it('tests issues against queries without running a search', async () => {
    const result = await client.issueSearch.matchIssues({
      issueIds: [Number(issue.id)],
      jqls: [`project = ${TEST_PROJECT_KEY}`, 'project = NOSUCHPROJECT'],
    });

    expect(result.matches).toHaveLength(2);
    expect(result.matches![0]!.matchedIssues).toContain(Number(issue.id));
    expect(result.matches![1]!.matchedIssues).toEqual([]);
    expect(result.matches![1]!.errors).toEqual([]);
  });

  it('suggests issues through the picker', async () => {
    const picker = await client.issueSearch.getIssuePickerResource({ query: issue.key });

    expect(Array.isArray(picker.sections)).toBe(true);
    expect(picker.sections!.length).toBeGreaterThan(0);

    for (const section of picker.sections!) {
      expect(typeof section.label).toBe('string');
      expect(Array.isArray(section.issues ?? [])).toBe(true);
    }
  });

  it('accepts bare words as a text search rather than rejecting them', async () => {
    const result = await client.issueSearch.searchIssues({ jql: 'this is not jql' });

    expect(result.issues).toEqual([]);
  });

  it('rejects genuinely malformed JQL with a typed 400', async () => {
    const error = await client.issueSearch
      .searchIssues({ jql: 'project = "unterminated' })
      .catch((e: unknown) => e);

    expect(error).toBeInstanceOf(Error);
    expect((error as { status?: number }).status).toBe(400);
  });

  it('answers an unmatched query with an empty result, not an error', async () => {
    const result = await client.issueSearch.searchIssues({
      jql: `project = ${TEST_PROJECT_KEY} AND summary ~ "nothingmatchesthisatall"`,
    });

    expect(result.issues).toEqual([]);
  });
});

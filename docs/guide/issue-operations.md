# Issue operations in 6.6

Custom field types, JQL and individual edit shortcuts are stable. Automatic discovery, fluent chains, callable resources, sequences, bulk operations and polling are experimental. Use the generated endpoint methods when you need the exact REST request or response.

## Find issues

```typescript
import { createCloudClient, type CustomField } from 'jira.js';

type Fields = { storyPoints: CustomField<number | null, number> };
const jira = createCloudClient<Fields>({
  host,
  auth,
  customFields: { storyPoints: { autoDiscover: true, boardId: 7 } },
});

const minPoints = jira.jql.field('storyPoints').gte(3);
const issues = jira.search.where({ project: 'EX' }).and(minPoints)
  .orderBy('created', 'desc').select('summary', 'storyPoints').pageSize(25).limit(50);

for await (const issue of issues) {
  console.log(issue.key, issue.fields?.storyPoints);
}
```

Replace the board and project with values from your site. Cloud search requests the summary by default so that Jira also returns the issue key. Data Center uses its own default. Use `select` before `pageSize` and `limit`. Pass complete text to `jira.search(text)` without additional clauses. Use objects or builders for composition. See [pagination](./pagination) for the cost of counts and iteration.

## Map custom fields

Cloud, Data Center and Agile clients accept a field ID such as `'customfield_10016'`, an exact name such as `{ name: 'Story Points' }`, or an automatic mapping. An ID needs no metadata request. Use a distinct alias for each field. The first type in `CustomField` describes reads. The second describes writes. Jira validates the values.

Automatic aliases include `sprint`, `epicLink`, `epicName`, `epicStatus`, `epicColor`, `rank`, `storyPointEstimate`, `storyPoints` and `boardEstimate`. Use the board ID to distinguish fields. A board can measure time. Check its units before using `boardEstimate`. Cloud uses `parent` for the epic relationship.

The client shares metadata requests and caches successful responses for one hour. Set `customFieldCache: { ttl: 60000 }` for one minute or `customFieldCache: false` to disable reuse. Call `jira.customFields.refresh()` to clear the cache. Use `await jira.customFields.resolve('storyPoints')` to check a mapping. A missing or ambiguous field can cause `CustomFieldResolutionError`. Inspect `alias`, `reason` and `candidates`.

The alias reads and writes the original field. JSON keeps the Jira ID. Supply either the alias or the ID in an update. Use `await jira.jql.resolve(minPoints)` to see the JQL for the site. Raw strings pass through unchanged.

## Read and update

```typescript
const ref = jira.issue('EX-1');
const comment = await ref.comment('10001');
const edit = ref.setSummary('Review estimates').addLabels('review').setFields({ storyPoints: 5 });
const payload = edit.build();
const updated = await edit.select('summary', 'storyPoints');
```

Each `await ref` or `ref.get()` reads the issue again. A child request uses the parent ID directly. Other examples include `jira.project('EX').versions()`, `agile.board(7).sprints()`, `desk.request('EX-1').comments()` and `assets.schema('9').types()`. Use the corresponding client for each example.

The edit combines compatible changes into one write. Use `jira.issue.setSummary('EX-1', 'Review')` or `jira.issue.setSummary({ issueIdOrKey: 'EX-1', summary: 'Review' })` for a single change. Use `jira.issues.create({ fields })` to create an issue. Use an account ID for Cloud assignments and a username for Data Center. Actions such as `assignToMe()` can require a user lookup.

A write starts once per operation instance. Use `clone()` only to repeat the write. By default the operation reads the issue after success. Use `withoutResult()` to skip this read and receive the write response. If the read fails, call `refresh()` on the `IssueRefreshError`. This retries only the read.

```typescript
const steps = ref.sequence(ref.addLabels('triage'), ref.assignToMe());
const result = await steps.withOptions({ timeout: 15000 });
```

A sequence runs in order and reads the issue once at the end. Failure stops the sequence. `SequenceError` contains `index`, `operation`, `completed` and `cause`. Jira keeps completed changes. Use `steps.settled({ signal })` instead to collect individual results. Cancellation stops new steps.

## Cloud bulk operations

```typescript
const report = await jira.issues.getMany(['EX-2', 'EX-1', 'EX-2']).settled();
const task = await jira.bulk.watch({ selectedIssueIdsOrKeys: ['EX-1', 'EX-2'] });
const progress = await jira.bulk.task(task.taskId).wait({ interval: 2000, timeout: 60000 });
```

The example subscribes you to two issues. `getMany` groups up to 100 distinct IDs or keys per request. It preserves order and duplicates. Moved keys can require additional lookups. A partial failure rejects the default await with `BulkOperationError`. Use `settled()` for individual results.

Cloud also supports bulk edit, move, transition, unwatch and delete. Save the task ID to resume polling. Use `getProgress()` for one request or `for await` for updates. Polling respects `Retry-After`. A partial failure rejects `wait()`. Use `settled()` to read the final report. Transport errors and timeouts reject both calls. An abort signal stops local polling. Only general Cloud tasks expose `jira.task(id).cancel()`.

## Cloud archive status and notifications

Read [`fields.softArchived`](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3719) on Cloud and Software issues and in issue webhook payloads. Use `isArchived` for the state. `archivedBy` has the assignee user shape and can be absent. Platform v2 and v3 issue reads and bulk fetches include the field by default. Request `fields: ['softArchived']` to select it, or `fields: ['*all', '-softArchived']` to exclude it. Use the archive and unarchive operations to change state. The field is read-only.

On `jira.issues`, pass `notifyUsers: false` to `createIssue`, `createIssues`, `assignIssue`, `deleteIssue` and `doTransition` to request suppression of notifications. The query parameter defaults to true on Jira. The SDK also forwards it on v2 wiki markup routes. For `createIssues` the setting applies to the full request.

## Cloud workflow versions

In `workflows.updateWorkflows`, set [`changeSummary`](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3748) on each entry of `workflows`. Use at most 2,048 characters without control characters. Jira treats blank text as absent. The exported `WorkflowUpdateSchema` checks the length when explicitly parsed. The client leaves enforcement to Jira.

`workflows.listWorkflowHistory` and `workflows.readWorkflowFromHistory` return an optional object containing `fromVersion`, `summary` and `writtenAt`. The first field identifies the version the update started from. The timestamp records the last summary write. Versions without a summary omit it. The list also omits it on intermediate versions.

Remove calls to [`workflows.getDefaultEditor`](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3707) before June 15, 2027. The only result is `NEW`. For custom field defaults, migrate to the plural [`defaultValues` operations](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3543) before July 2027.

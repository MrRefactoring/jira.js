# Pagination

Use `await` to read the first page of a collection request. Use `for await` on the same request to read individual items.
Both operations share the first HTTP response. Each new iterator requests subsequent pages again.

```typescript
import { createCloudClient } from 'jira.js';

const jira = createCloudClient({ host, auth });
const request = jira.issueSearch.searchIssues({ jql: { project: 'EX' }, fields: ['summary'], maxResults: 50 });
const page = await request;

for await (const issue of request) {
  console.log(issue.key);
  if (issue.key === 'EX-42') break;
}
```

`maxResults` controls the page size. A short page can have a continuation token.
The iterator follows the API's pagination metadata. A direct loop that stops early does not request another page.
For a method that returns an array without pagination, the loop reads that array once.

## Search for issues (@experimental)

On Cloud and Data Center, the experimental `jira.search()` accepts a JQL string, object, or builder expression. The first request starts when you read the result.

```typescript
const search = jira.search({ project: 'EX' }).pageSize(25).limit(40);
const keys = await search.map(issue => issue.key);
```

Each call to `pageSize()` or `limit()` returns a new search. The example requests 25 issues per page and stops after 40 issues.
On Cloud, `count()` reads pages up to the limit. Use `estimatedCount()` for an approximate count. Recent changes can affect the estimate.
Data Center uses the first page’s `total` when available. After a local filter, `count()` iterates through the matching items.
Issues can change between requests.

## Select issue fields

In Cloud, Agile, and Data Center, TypeScript uses `fields` to narrow the issue, page, and iterator item types. Fields remain optional. A dynamic `string[]` keeps the original type.
Pass an array or a readonly tuple. Methods that accept a string also support comma-separated names and exclusions such as `*all,-description`.

```typescript
const issues = jira.issueSearch.searchIssuesPost({
  jql: { project: 'EX' },
  fields: ['summary', 'status'],
});

for await (const issue of issues) {
  console.log(issue.fields?.summary, issue.fields?.status?.name);
}
```

With `expand: 'versionedRepresentations'`, read values from `versionedRepresentations`. Cloud omits `fields` in this mode. Data Center can return `null`.

## Work with items

```typescript
const labels = jira.labels.getAllLabels({ maxResults: 50 });
const names = await labels.filter(label => label.startsWith('team-')).take(10);
const first = await labels.first();
const lengths = await labels.map(label => label.length).toArray();
```

After a transformation, `await` collects the entire result. Use `for await` on the transformed collection to stream items.
`all()` and `toArray()` collect every item. `count()` reads the collection and counts items.
Use `take` (alias `limit`), `skip` (alias `drop`), `takeWhile`, `dropWhile`, and `chunk` to control the output.
`first`, `find`, `some`, and `every` stop as soon as the answer is known.

Callbacks run sequentially by default. Place `concurrency(4)` before `map`, `flatMap`, `filter`, or `forEach` to run up to four callbacks at once.
Results stay in input order. Concurrent operations can read ahead and start work before a downstream limit stops the loop.
`reduce` always runs sequentially and takes an initial value.

Pass `{ signal: controller.signal }` as the second argument to the endpoint to cancel requests.
A pagination failure such as a repeated cursor throws `PaginationError` with `method`, `page`, and `reason`.
The iterator preserves request errors and the abort reason.

## Mock a request

```typescript
import { paginatedResponse } from 'jira.js/tests';
import type { PageString } from 'jira.js/cloud/models';

const mock = paginatedResponse<PageString>({ values: ['a'] }, undefined, [{ values: ['b'] }]);
const labels = await mock.all();
```

Pass a selector as the second argument if a page has several arrays, for example `page => page.issues ?? []`.

## Migrate from paginate

`paginate` is deprecated in 6.6.0. Existing imports from `jira.js` and `jira.js/core` still work.
Replace the adapter with the endpoint call directly.

```typescript
for await (const label of jira.labels.getAllLabels({ maxResults: 50 })) {
  console.log(label);
}
```

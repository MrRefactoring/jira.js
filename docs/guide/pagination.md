# Pagination

`paginate` returns individual items in a `for await` loop. It requests a single page at a time.
It requests the next page after the loop reads all items on that page.
If the loop stops, the iterator stops before it requests another page.

Import `paginate` from `jira.js` or `jira.js/core`. Endpoint methods return a single page.

## Offset pagination

```typescript
import { createCloudClient, paginate } from 'jira.js';

const jira = createCloudClient({ host, auth });
const labels = paginate({
  initialParameters: { startAt: 0, maxResults: 50 },
  fetchPage: jira.labels.getAllLabels,
  getItems: page => page.values ?? [],
  getNextParameters: (page, parameters) =>
    page.isLast || !page.values?.length
      ? undefined
      : { ...parameters, startAt: (page.startAt ?? parameters.startAt) + page.values.length },
});

for await (const label of labels) {
  console.log(label);
}
```

`paginate` uses `initialParameters` for the first request. `getItems` selects the items for the loop.
`getNextParameters` returns the parameters for the next request. It returns `undefined` to stop the loop.
The iterator does not change the parameters that you supply.

The adapter controls when the iteration stops. A short or empty page can have a continuation token.
`paginate` does not use the page length to identify the last page.

## Cursor pagination

```typescript
import { createCloudClient, paginate } from 'jira.js';
import type { SearchIssues } from 'jira.js/cloud/parameters';

const jira = createCloudClient({ host, auth });
const initialParameters: SearchIssues = { jql: 'project = EXAMPLE', maxResults: 50 };

for await (const issue of paginate({
  initialParameters,
  fetchPage: jira.issueSearch.searchIssues,
  getItems: page => page.issues ?? [],
  getNextParameters: (page, parameters) =>
    page.nextPageToken ? { ...parameters, nextPageToken: page.nextPageToken } : undefined,
})) {
  console.log(issue.id);
}
```

## Cancellation and failures

Set `signal: controller.signal` in the pagination options.
`paginate` passes this `AbortSignal` to each endpoint call.
It also reads the signal between items. Cancellation can stop the loop after it receives a page.
`paginate` throws the abort reason without changes.

`paginate` throws endpoint and adapter errors without changes. The client controls retries.
`fetchPage` receives the current parameters and a second argument of type `RequestOptions`.
To enable cancellation during the request, give the endpoint this argument in your wrapper.

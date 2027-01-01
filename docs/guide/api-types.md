# API signature types

Some names in the API reference describe how TypeScript builds the result of a call. They are internal to the SDK.
Use the public types below or let TypeScript infer the result from the call.

## Clients

`CloudClient<F>` and `ServerClient<F>` combine two sets of methods. `Endpoints<F>` provides the API groups, such as
`jira.issues`. `Resources<F>` adds the high-level operations and resource accessors for that client. Both use the same
custom field map `F`.

A `Resource<T>` is a deferred read. Await it to fetch the value or call `.get(options)` to pass request options.
Each read can send a new request. See [issue operations](./issue-operations).

## Pages

`PageRequest<Page, Key>` selects the item type from the collection at `Key` in a page, including a nested collection
such as `data.units`. With a null key the page itself is the array. The public type is
`PaginatedResponse<Page, Item>`. Awaiting it returns the first page. Iterating it yields individual items.
`CollectionMethods<Item>` provides operations such as `map`, `filter`, `take`, `first` and `toArray`.

```typescript
import type { PaginatedResponse } from 'jira.js';

async function firstThree<Page, Item>(request: PaginatedResponse<Page, Item>) {
  return request.take(3).toArray();
}
```

The `paginatedResponse` test helper infers `Item` from an array page or the array-valued properties of an envelope.
Pass an explicit selector for ambiguous pages. See [pagination](./pagination).

## Issue selection

`IssueMethod` and `IssuePageMethod` describe the overloads for one issue and a page of issues.
`IssueSelection` accepts a string, a readonly array of strings or an omitted value. `SelectParameters` preserves
literal values for `fields` and `expand` where the operation supports them.

`SelectedIssue` narrows the issue fields based on those literals. With a dynamic string the result keeps the broader
issue type. `SelectedPage` applies the same selection to each issue and keeps the pagination metadata.

```typescript
const request = jira.issueSearch.searchIssues({ jql: 'project = EX', fields: ['summary'] });
type SearchPage = Awaited<typeof request>;
```

## Custom fields

`FieldConfig<F>` adds the optional `customFields` and `customFieldCache` settings to the client configuration.
Declare each alias with the public `CustomField<Read, Write>` type. `WithFields` adds the read types to one issue.
`WithIssues` applies them to the issues in a result. `ClientField` selects the JQL comparisons available for an alias
based on its read type. See [custom field configuration](./issue-operations).

## Refresh options

After a successful write followed by a failed read, `IssueRefreshError.refresh(options)` repeats only the read.
Its internal `Options` type accepts the public `RequestOptions` plus an optional `timeout` in milliseconds.
A supplied abort signal can cancel the read before the timeout expires.

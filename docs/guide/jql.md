# Build JQL queries

Since 6.5.0, you can pass a string, a JavaScript object or a builder expression to a JQL request parameter. The SDK renders the input before sending it. Jira still returns JQL as text.

## Start with an object

Use a field name as a key and a string or number for equality. Conditions on the same object are joined with `AND`.

```typescript
import { createCloudClient, jql, type JqlQuery } from 'jira.js';

const jira = createCloudClient({ host, auth });
const query = {
  project: 'PROJ',
  status: { notIn: ['Done', 'Closed'] },
  orderBy: { created: 'desc' },
} satisfies JqlQuery;

const page = await jira.issueSearch.searchIssues({ jql: query });
const text = jql.stringify(query);
```

The request carries this string.

```text
project = "PROJ" AND status NOT IN ("Done", "Closed") ORDER BY created DESC
```

## Group conditions

For a dynamic field name, write `{ field: name, eq: value }`. This also works for fields named after query operators.

Use `and` and `or` with arrays of queries. Use `not` with one query. A function call is explicit, so the string `'currentUser()'` stays a literal.

```typescript
const page = await jira.issueSearch.searchIssuesPost({
  jql: {
    project: 'PROJ',
    or: [
      { assignee: { func: 'currentUser' } },
      { field: 'assignee', isEmpty: true },
    ],
    not: { status: 'Closed' },
    'Story Points': { gte: 3, lt: 8 },
  },
});
```

## Build a reusable expression

The builder returns a new expression at each step. Mix objects and builder expressions freely. Apply sorting last, on the outer query.

```typescript
import { jql } from 'jira.js/core';

const active = jql.field('status').notIn(['Done', 'Closed']);
const mine = jql.field('assignee').eq(jql.func('currentUser'));
const query = active.and(mine.or({ assignee: { isEmpty: true } })).orderByDesc('created');

await jira.issueSearch.searchIssues({ jql: query });
```

Use `jql.stringify(query)` to get the JQL text from an object, a builder expression or a string. For a builder expression, `query.toString()`, `String(query)` and template literals produce the same text. Pass the query directly to the client for normal requests.

Use the same inputs with Data Center `issueSearch.search` and `issueSearch.searchUsingSearchRequest`, Agile board searches, filters, and Data Center service desk queues. Cloud `matchIssues` accepts mixed entries in `jqls`. Issue pickers also accept structured `currentJQL`.

| Object condition | Builder method | JQL |
| --- | --- | --- |
| `eq`, `ne` | `.eq()`, `.ne()` | `=`, `!=` |
| `gt`, `gte`, `lt`, `lte` | `.gt()`, `.gte()`, `.lt()`, `.lte()` | `>`, `>=`, `<`, `<=` |
| `contains`, `notContains` | `.contains()`, `.notContains()` | `~`, `!~` |
| `in`, `notIn` | `.in()`, `.notIn()` | `IN`, `NOT IN` |
| `isEmpty: true`, `isEmpty: false` | `.isEmpty()`, `.isNotEmpty()` | `IS EMPTY`, `IS NOT EMPTY` |

Use `jql.func('membersOf', 'developers')` or `{ func: 'membersOf', args: ['developers'] }` for function arguments. Sort with `orderBy: { priority: 'desc', key: 'asc' }` or `.orderByDesc('priority').orderBy('key')`.

## TypeScript suggestions

Use `satisfies JqlQuery` to check a reusable object and preserve its inferred type. For example, TypeScript rejects `{ status: { in: 'Done' } }` because `in` needs a list.

The editor suggests common fields inside `jql.field('')`, `orderBy` and query objects. It also suggests functions inside `jql.func('')`. These suggestions are static. They do not require a connection to Jira.

Your site can have additional fields and functions. Use `jql.field('cf[10001]').gte(3)` or `{ field: 'Story Points', gte: 3 }` to check the operator on a custom field. With a custom object key, TypeScript can accept an invalid operator. The SDK checks it before sending the request.

## Limits

The keys `field`, `and`, `or`, `not` and `orderBy` are reserved. Empty conditions, empty lists, invalid function names and unknown operators fail before the request. Omit an optional condition entirely instead of setting its value to `undefined`.

Use an existing JQL string for history operators such as `WAS` or `CHANGED`. Strings pass through unchanged. Keep user-supplied values inside object conditions or builder methods. Jira checks field availability and operator compatibility.

## Cloud search limits from January 11, 2027

[Jira Cloud search limits](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3657) apply to strings and structured queries alike. The SDK sends one request for each `jira.issueSearch.matchIssues` call. Split larger inputs before calling it and keep the original query order when matching results to queries.

| Search | Jira behavior |
| --- | --- |
| `POST /rest/api/3/jql/match` | Rejects more than 50 issue IDs or 10 JQL queries in one request. |
| Assets `aql()` or `iql()` in JQL | Each function can match 10,000 assets. More matches fail the search. |
| Issue links | Searches up to 1,000 local and 500 remote links per issue. Additional links are excluded. |
| Worklogs | Only the latest 1,000 per issue are searchable. |
| Saved filters | Rejects cycles and nesting deeper than eight levels. Expanded clauses and values count towards query limits. |
| `WAS`, `WAS IN`, `CHANGED`, `UPDATEDBY()` | The [history window](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3652) defaults to one year, or three years on sites with frequent use. Administrators can set one to three years. |

The window applies to field changes. Older issues and searches on current field values remain available. For a complete history, read issue changelogs through REST. A successful JQL response can omit older data and excess links. The SDK cannot infer completeness from the HTTP status.

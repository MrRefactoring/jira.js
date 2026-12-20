# Response Validation

The client validates each response against the endpoint schema. If the response agrees with the schema, the client changes date strings to `Date` objects and returns the validated fields.

By default, if the response does not agree with the schema, the client returns the body without validation. It gives one warning for each schema mismatch. This warning is an example.

```
[jira.js] GET /rest/api/3/project/{projectIdOrKey}/role answered with something the schema
does not describe: at `10002`, expected string, got number. The response is returned
unvalidated. Set `onSchemaMismatch` to 'silent' to stop these, or pass a function to handle
them yourself.
```

## Default behavior for schema mismatches {#why-it-warns-instead-of-throwing}

Jira response fields can change with the site locale, enabled features, project type, and custom fields. Project types include team-managed and company-managed projects. Atlassian can also add enum values.

If the schema does not agree with the response, the default setting gives a warning. Your integration can continue to use the response.

## Configure schema mismatch behavior {#configuring-it}

```typescript
const jira = createCloudClient({
  host,
  auth,
  onSchemaMismatch: 'warn',
});
```

| Value | Behavior |
| --- | --- |
| `'warn'` (default) | The client writes one warning for each schema mismatch to stderr. It returns the body without validation. |
| `'silent'` | The client returns the body without validation or a warning. |
| `'throw'` | The client throws a `SchemaMismatchError`. |
| A function | The client sends the report to this function. The client does not write a warning. |

### Tests with `'throw'` {#throw-belongs-in-tests}

Set `onSchemaMismatch` to `'throw'` in tests. A schema mismatch then causes a test failure.

```typescript
const jira = createCloudClient({
  host,
  auth,
  onSchemaMismatch: process.env.NODE_ENV === 'test' ? 'throw' : 'warn',
});
```

### Send reports to a function {#handling-it-yourself}

Supply a function to send reports to a logger, a counter, or an error tracker. The client sends each report to the function. It does not write a warning to stderr.

```typescript
import type { SchemaMismatchReport } from 'jira.js';

const jira = createCloudClient({
  host,
  auth,
  onSchemaMismatch: (report: SchemaMismatchReport) => {
    logger.warn({ endpoint: report.endpoint, issues: report.issues }, 'jira schema drift');
  },
});
```

## The report

```typescript
interface SchemaMismatchReport {
  endpoint: string;              // 'GET /rest/api/3/project/{projectIdOrKey}/role'
  issues: {
    path: string;                // 'values.0.created' — empty for the response root
    expected: string;            // what the schema wanted
    received: string;            // what arrived, named by type
  }[];
}
```

The report contains field paths and type names. It does not contain response values. Examples of response values are issue summaries, display names, and custom field values. You can include this report in an issue. A `SchemaMismatchError` has the same report in `.report`.

For errors from the client, `SchemaMismatchError.body` is empty. For compatibility, the constructor accepts a string as its second argument. With a string argument, the constructor puts the string in `body` and sets an empty report (`endpoint: ''`, `issues: []`). If you supply a structured report, the constructor keeps `report` and `cause`.

## Warning output {#noise}

During a process, the client gives one warning for each endpoint, field, and expected type with a schema mismatch. For example, one field with the same schema mismatch in 500 issues causes one warning.

The client writes warnings to **stderr**. If you redirect or pipe stdout, the other command or file gets only the stdout data.

```bash
my-cli issues > out.json      # the warning stays in the terminal, out.json is clean
my-cli issues | jq '.total'   # jq never sees it
my-cli issues 2>/dev/null     # silenced
```

## Send a schema mismatch report {#found-drift-report-it}

A schema mismatch usually occurs because the schema does not include a Jira API change. [Open an issue](https://github.com/MrRefactoring/jira.js/issues/new). Include the report in the issue.

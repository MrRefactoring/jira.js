# Jira Data Center

Use `createServerClient` for self-hosted Jira. Data Center uses `/rest/api/2`, wiki markup, and user identifiers `name` and `key`.
Cloud uses `/rest/api/3`, Atlassian Document Format, and `accountId`. The two clients share the HTTP transport.

```typescript
import { createServerClient } from 'jira.js';

const jira = createServerClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'bearer', token: 'YOUR_PERSONAL_ACCESS_TOKEN' },
});

const issue = await jira.issues.getIssue({ issueIdOrKey: 'PROJ-1' });
```

The Data Center client includes the platform API, the Agile API, and session endpoints.
Atlassian supplies one specification for these endpoints. The Cloud Agile API uses a different factory.

## Issue fields

The response type `IssueFields` includes system and Agile fields. Jira can omit individual fields or return `fields: null` for an ID-only request.
Create and edit requests use `IssueWriteFields`. Permissions and screen configuration also control which fields Jira accepts.
To clear a description, send an empty string. Jira returns `null` for an empty description.

```typescript
const issueIdOrKey = 'PROJ-1';
const task = await jira.issues.getIssue({ issueIdOrKey, fields: ['summary', 'status'] });
console.log(task.fields?.status?.name);
await jira.issues.editIssue({ issueIdOrKey, fields: { description: '' } });
```

Values of `customfield_*` default to `unknown`. Resolve field IDs for each instance.
On search pages, `maxResultWindow` can be absent, numeric, or `null`.

## Supported versions

The library uses the Jira Data Center 11.3 LTS OpenAPI specification (version 11.3.15). The client operates with **Jira Data Center version 10.0 or higher**.
There are differences in 9 of the 444 operations between Jira 10.0 and 11.3. The endpoint documentation gives the first release for each operation.
If a previous version does not have an operation, Jira returns `404`.

The client does not operate with Jira 9.x. Atlassian did not supply an OpenAPI specification for Jira 9.x.
Jira 9.x reached its end-of-life date on June 26, 2026.

## Path parameters

Use raw values for Data Center path parameters. The client encodes each value as one URL path segment.
The segment can contain `/`, `?`, `#`, spaces, Unicode characters, or percent signs as data.
Do not call `encodeURIComponent` on the values first. For example, for the raw value `a%2Fb`, the client sends `a%252Fb`.

The encoding does not change numeric IDs or the path separators in the route. The client serializes query parameters at a different step.

```typescript
await jira.issues.getIssueProperty({ issueIdOrKey: 'PROJ-1', propertyKey: 'team/status' });
```

## Authentication

::: warning Basic authentication is disabled by default on Jira 11
Jira 11.0 disables basic authentication by default. It also rejects requests to `/rest/auth/1/session`.
With the default configuration, use a personal access token.
An administrator can enable basic authentication in **Administration → System → Authentication methods**.
:::

### Personal access token

Atlassian recommends personal access tokens. Jira accepts these tokens from version 8.14.
You can use the same configuration for Jira 10.x and 11.x.
Get a token in **Profile → Personal Access Tokens**.

```typescript
const jira = createServerClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'bearer', token: 'YOUR_PERSONAL_ACCESS_TOKEN' },
});
```

### Username and password

Set `username` for a self-hosted account. The client uses the `email` field for Cloud basic authentication.

```typescript
const jira = createServerClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'basic', username: 'jdoe', password: 'hunter2' },
});
```

### OAuth 2.0

The Data Center instance is the authorization server. The OAuth 2.0 requests use the instance directly.
They do not use the Atlassian gateway or a `cloudId`.
An administrator registers the app as an **incoming application link**. This gives the app a client ID and a client secret.

```typescript
import { createServerClient, generateServerAuthorizationUrl, exchangeServerAuthorizationCode } from 'jira.js';

const host = 'https://jira.your-company.com';

// 1. Send the user here.
const url = generateServerAuthorizationUrl({
  host,
  clientId: 'YOUR_CLIENT_ID',
  scopes: ['READ', 'WRITE'],
  redirectUri: 'https://your-app.example.com/callback',
  state: 'a-nonce-you-verify-on-return',
});

// 2. Exchange the code the callback carries.
const tokens = await exchangeServerAuthorizationCode({
  host,
  clientId: 'YOUR_CLIENT_ID',
  clientSecret: 'YOUR_CLIENT_SECRET',
  code: 'CODE_FROM_THE_CALLBACK',
  redirectUri: 'https://your-app.example.com/callback',
});

// 3. Let the client refresh on its own from here.
const jira = createServerClient({
  host,
  auth: {
    type: 'oauth2Server',
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    clientId: 'YOUR_CLIENT_ID',
    clientSecret: 'YOUR_CLIENT_SECRET',
    redirectUri: 'https://your-app.example.com/callback',
    expiresAt: Date.now() + tokens.expiresIn * 1000,
    onTokenRefresh: ({ refreshToken }) => save(refreshToken),
  },
});
```

The scope order is `READ`, `WRITE`, `ADMIN`, and `SYSTEM_ADMIN`.
Each scope includes the permissions of all scopes before it.

Include `redirectUri` in the configuration for token refresh.
Data Center also validates it when it refreshes a token. If the request does not contain it, Data Center returns `invalid_grant`.

## Development information

All 19 methods in `jira.developmentStatus` are experimental. They use the internal Jira Software
`/rest/dev-status/1.0` API. [Atlassian can change or remove these endpoints without notice](https://jira.atlassian.com/browse/JSWSERVER-16544).
The available data depends on the Jira version, the integration and the permissions of the caller.

Use [summary and detail](https://support.atlassian.com/jira/kb/how-to-retrieve-pull-request-and-bitbucket-repo-and-branch-information-from-an-issue-using-rest-api/)
to read the Development panel. Both calls take the numeric issue ID as a string.

```typescript
const issue = await jira.issues.getIssue({ issueIdOrKey: 'PROJ-1' });

if (!issue.id) throw new Error('The issue has no numeric ID.');

const summary = await jira.developmentStatus.getIssueDevelopmentStatusSummary({ issueId: issue.id });
const development = await jira.developmentStatus.getIssueDevelopmentStatusDetail({
  issueId: issue.id,
  applicationType: 'stash',
  dataType: 'pullrequest',
});
```

The detail call requires all three parameters. Jira rejects issue keys in `issueId`.
The client sends `applicationType` and `dataType` as strings without changes.
Examples include `stash`, `bitbucket`, `github`, `githube`, `pullrequest`, `repository`, and `branch`.
Use the identifiers for your integration.

The response models keep the fields that each integration supplies.
An HTTP `200` response can contain an `errors` array. The client keeps that array.
The client uses the standard SDK behavior for HTTP failures, cancellation, and schema errors.

Tests verified responses with pull request, branch, and repository data on Jira Software Data Center 10.3.27 and Bitbucket Data Center 9.6.5.
These tests used `applicationType=stash`. The query with `dataType=pullrequest` returned pull requests and branches.
The query for `branch` returned an empty response object.
Refer to `tests/fixtures/development-status` for the responses and the test configuration.
Tests did not include GitHub, GitHub Enterprise, or Bitbucket Cloud.

### Other Development Status operations

| Purpose | Methods |
| --- | --- |
| Issue actions and cached summaries | `getIssueDevelopmentTargets`, `refreshIssueDevelopmentSummaries`, `getStaleIssueIds`, `getBrokenProviders` |
| Provider status | `getProviderAuthenticationStatus` |
| Build trigger settings | `getBuildTriggerApps`, `getBuildTriggerEnvironments` |
| Trigger diagnostics | `getPullRequestTriggerDiagnostics`, `getPullRequestReopenedTriggerDiagnostics`, `getBranchCreatedTriggerDiagnostics`, `getCommitTriggerDiagnostics`, `getReviewTriggerDiagnostics` |
| Labs preferences | `getLabsOptIn`, `updateLabsOptIn` |
| Administrative maintenance | `startDevelopmentSummaryMigration`, `deleteDevelopmentSummary` |
| Provider callback | `updateDevelopmentSummaryFromWebhook` |

`refreshIssueDevelopmentSummaries` takes an array of IDs in `issueId` and refreshes the cache even though Jira uses GET.
The maintenance methods start a migration or delete stored summary data. Availability depends on server settings.
The provider callback requires a signed request from an authorized integration. The SDK does not sign it for you.

The endpoint list and query parameters come from the plugin REST declarations in Jira Software 10.3.27 and 11.3.15.
Only the detail call has recorded live fixtures in this project.

### Check the detail response

Run `pnpm build`.
To verify an issue with development data, use its issue key in this command.

```bash
JIRA_SERVER_DEV_ISSUE_KEY=PROJ-1 JIRA_SERVER_DEV_APPLICATION_TYPE=stash pnpm check:development-status
```

The check uses `JIRA_SERVER_BASE_URL`, `JIRA_SERVER_USERNAME`, and `JIRA_SERVER_PASSWORD`.
For a successful check, the responses must contain pull request and branch data. The data can come from different responses.

Set `JIRA_SERVER_DEV_CAPTURE_DIR` to save the responses and a verification report. The report includes queries that could not supply data.
The standard live test suite examines the response structure without an integration.
An empty response verifies only the response structure.

## Issue fields

The server can return `fields: null` in a minimal issue response. In platform and Agile tests on Jira Software Data Center 10.3.27, the server returned this value for `fields=id`.
The Data Center `Issue.fields` type can be an object, `null`, or `undefined`. The client keeps the value from the response.
Use optional chaining or `issue.fields ?? {}` to read fields.

## Cluster index snapshot

`cluster.requestCurrentIndexFromNode` requests an index snapshot from a cluster node.
The server processes the request asynchronously. Atlassian deprecated this operation in Jira 10.4 and marks it for removal.
Availability depends on the Jira version and the search platform.

A Jira Software Data Center 10.3.27 test on a cluster with 2 active nodes returned an empty HTTP `200` response.
The response shows that the server accepted the request. The test did not verify completion of the snapshot transfer.

## Webhooks

Atlassian supplies a description of the webhook endpoints in prose.
The Jersey WADL at `/rest/jira-webhook/1.0/application.wadl` gives the request formats. Its empty `grammars` element gives no body formats.
Tests on a Data Center instance verified the 9 operations, including `createWebhook`.

```typescript
const webhook = await jira.webhooks.createWebhook({
  name: 'issue created',
  url: 'https://example.com/hooks/jira',
  events: ['jira:issue_created'],
});

const statistics = await jira.webhooks.getWebhookStatistics({ webhookId: webhook.id });
```

Jira 10 moved the webhook endpoints to `/rest/jira-webhook/1.0/`.
Before Jira 10, the path was `/rest/webhooks/1.0/webhook`. Jira returns `404` for this path from version 10.0.

`getWebhookTransitions` returns the workflow and transition names linked to the webhook.
`getLatestWebhookInvocation` returns the latest matching delivery or `undefined` when Jira responds with HTTP 204.
Use `event` and `outcome` to filter deliveries. The response can contain headers and request or response bodies.
Avoid logging those values.

```typescript
const links = await jira.webhooks.getWebhookTransitions({ webhookId: webhook.id });
const latest = await jira.webhooks.getLatestWebhookInvocation({
  webhookId: webhook.id,
  event: 'jira:issue_created',
  outcome: ['FAILURE', 'ERROR'],
});
```

The live fixture returned no workflow links and no prior delivery. The populated response models follow
the Jira workflow mapping and webhook history classes in the plugin distributions.

## Cloud and Data Center comparison {#coming-from-cloud}

| | Cloud | Data Center |
| --- | --- | --- |
| Factory | `createCloudClient` | `createServerClient` |
| Import | `jira.js/cloud` | `jira.js/server` |
| API version | `/rest/api/3` | `/rest/api/2` |
| Agile | Separate `createAgileClient` | In the same client |
| Rich text | Atlassian Document Format | Wiki markup as a string |
| User identity | `accountId` | `name` and `key` |
| Basic authentication | Email and API token | Username and password |

For Data Center, import types from `jira.js/server`.
Types in the modules can have the same name and different fields. Examples include `Issue`, `Project`, and `User`.

## A local instance

The repository contains a Jira Data Center instance for live tests.

```bash
pnpm jira-dc:up       # start it and run the setup wizard
pnpm test:live:server # run the Data Center suites against it
pnpm jira-dc:down     # stop it and delete its data
```

The default Jira Software image uses version 10.3.25 (10.3 LTS). The first start can take more than 10 minutes.
Get a license key that expires after 3 hours from [Atlassian's timebomb licences page](https://developer.atlassian.com/platform/marketplace/timebomb-licenses-for-testing-server-apps/).
Before the first start, save it as `docker/jira-dc/timebomb-license.txt`.

Set `JIRA_DC_VERSION=11.3` to start Jira 11.3. The live test suites cannot authenticate with its default configuration.
Jira 11.0 disables basic authentication and rejects `/rest/auth/1/session` by default.
To get a personal access token, you must sign in through a browser. The test setup runs without a browser.
The test suites can complete setup automatically on Jira 10.3.

`docker/jira-dc/compose.yaml` uses 2 environment variables for the database. Set `ATL_DB_DRIVER` for the driver class.
Without it, `dbconfig.xml` has an empty `<driver-class>` element. Jira cannot connect and the wizard shows empty database fields.
Set `ATL_DB_TYPE` to `postgres72` for all PostgreSQL versions.

Only the database setup uses environment variables.
`scripts/lib/dcRig.ts` configures the license, administrator, and mail with HTTP requests.

## API compatibility with 11.3 and 12.0

The SDK uses the [11.3 API](https://developer.atlassian.com/server/jira/platform/rest/v11003/intro/) as its baseline. The [12.0 API](https://developer.atlassian.com/server/jira/platform/rest/v12000/intro/) retains the platform and Agile paths. Continue using `createServerClient` and `startAt` for board and sprint issue lists. Cloud cursor tokens, `reconcileIssues`, Cloud workflow history and Workspace Events are separate contracts.

- Send sprint start and end dates with seconds and an explicit offset, for example `2027-01-01T12:00:00+03:00`. Jira 12 rejects date-only values and timestamps without an offset.
- Role actors can include `id`, `displayName` and `type`. Remote issue link writes can return `id` and `self`. Treat `clusterLocks` as optional. The 11.3 cluster snapshot deprecation remains relevant for 11.x callers.
- On Service Management Data Center, read `_links ?? get_links` on a portal or software info response. A request type field choice can contain nested `children`.

These additions follow the published schemas. Availability of individual resources also depends on the installed applications, permissions and instance configuration.

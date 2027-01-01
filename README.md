> 🌐 **English** · [Русский](README.ru.md)

<div align="center">
  <img alt="jira.js — Jira REST API client for JavaScript and TypeScript" src="https://bad37fb3-cb50-4e0b-9035-a3e09e8afb3b.selstorage.ru/jira.js%2Flogo.svg"/>

  <a href="https://www.npmjs.com/package/jira.js" target="_blank" rel="noopener noreferrer"><img alt="NPM version" src="https://img.shields.io/npm/v/jira.js.svg?maxAge=3600&style=flat-square" /></a>
  <a href="https://www.npmjs.com/package/jira.js" target="_blank" rel="noopener noreferrer"><img alt="NPM downloads per month" src="https://img.shields.io/npm/dm/jira.js.svg?maxAge=3600&style=flat-square" /></a>
  <a href="https://github.com/MrRefactoring/jira.js" target="_blank" rel="noopener noreferrer"><img alt="build status" src="https://img.shields.io/github/actions/workflow/status/mrrefactoring/jira.js/.github/workflows/ci.yaml?branch=master&style=flat-square"></a>
  <a href="https://github.com/mrrefactoring/jira.js/blob/master/LICENSE" target="_blank" rel="noopener noreferrer"><img alt="license" src="https://img.shields.io/github/license/mrrefactoring/jira.js?color=green&style=flat-square"/></a>
  <a href="https://www.typescriptlang.org/" target="_blank" rel="noopener noreferrer"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square&logo=typescript" /></a>
  <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer"><img alt="Node.js" src="https://img.shields.io/badge/Node.js-22%2B-green?style=flat-square&logo=node.js" /></a>

  <h1>jira.js — Jira REST API client for Node.js, TypeScript &amp; browsers</h1>
  <p>JavaScript / TypeScript library for Node.js and browsers to interact with Atlassian Jira APIs</p>
</div>

## About

**Jira.js** is a TypeScript client for the Atlassian Jira REST APIs — Jira Cloud and self-hosted Jira Data Center — for [Node.js](https://nodejs.org/) and browsers. It covers twelve surfaces in nine groups:

- **[Jira Cloud platform API](https://developer.atlassian.com/cloud/jira/platform/rest/)** - issues, projects, fields, workflows
- **[Jira Agile API](https://developer.atlassian.com/cloud/jira/software/rest/intro/)** - sprints, boards, backlog
- **[Jira Service Management API](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro/)** - requests, queues, organizations
- **[Assets API](https://developer.atlassian.com/cloud/assets/rest/)** - the configuration management database, on Cloud and Data Center alike
- **[Teams API](https://developer.atlassian.com/platform/teams/rest/v1/)** - teams, their members and external links, at organization level
- **[Workspace Events API](https://developer.atlassian.com/cloud/admin/audit-log/rest/intro/)** - workspace audit events and asynchronous exports
- **[Organization APIs](https://developer.atlassian.com/cloud/admin/organization/rest/)** - directories, users, groups, domains, policies and SCIM provisioning, above the site
- **[Jira Data Center API](https://developer.atlassian.com/server/jira/platform/rest/)** - self-hosted Jira 10.0 and later, platform and Agile in one client
- **[Jira Service Management Data Center API](https://developer.atlassian.com/server/jira-servicedesk/rest/)** - self-hosted requests, queues, request types, organizations

> **6.0 is a rewrite, not a refresh.** `npm install jira.js` now installs 6.x. Read [MIGRATION.md](./MIGRATION.md) before upgrading — it says plainly who should stay on `jira.js@5`, which receives security fixes and fixes for critical regressions through January 31, 2027.

### Key Features

- ✅ **Type-Safe**: every endpoint, parameter and model is typed, and `src/` ships with the package so "go to definition" lands on the real source
- ✅ **Validated at runtime**: responses are checked against a schema, and drift is reported by field instead of surfacing as `undefined` three frames later
- ✅ **Promise-based**: clean, async/await-friendly methods throughout
- ✅ **Tree-Shakable**: import a single endpoint function instead of a whole client
- ✅ **Universal**: one ESM build for Node.js 22+ and modern browsers
- ✅ **One dependency**: `zod`, and nothing else
- ✅ **Typed errors**: a hierarchy with predicates that survive bundling, minification and duplicate installs
- ✅ **OAuth 2.0 (3LO)**: automatic refresh, single-flight, `401` retry and cloud id resolution

Built for Jira integrations, automation, webhook handlers, CI/CD pipelines and browser-based tools.

## Table of Contents

- [Getting Started](#getting-started)
  - [Installation](#installation)
  - [Quick Example](#quick-example)
  - [JQL](#jql)
- [Documentation](#documentation)
- [Usage](#usage)
  - [Authentication](#authentication)
    - [Email and API Token](#email-and-api-token)
    - [Bearer Token](#bearer-token)
    - [OAuth 2.0](#oauth-20)
    - [Jira Data Center](#jira-data-center)
  - [Error Handling](#error-handling)
  - [Cancelling a Request](#cancelling-a-request)
  - [Custom `fetch`](#custom-fetch)
  - [Response Validation](#response-validation)
  - [API Structure](#api-structure)
- [Tree Shaking](#tree-shaking)
- [Other Products](#other-products)
- [License](#license)

## Getting Started

### Installation

**Requires Node.js 22 or newer.** The package is ESM-only — there is no CommonJS build. TypeScript users need **5.7 or newer**: the declarations name `ArrayBufferView`, which earlier compilers read as a different type.

```bash
# Using npm
npm install jira.js

# Using yarn
yarn add jira.js

# Using pnpm
pnpm add jira.js
```

**TypeScript users**: type definitions are included - no additional `@types` package needed.

### Quick Example

```typescript
import { createCloudClient } from 'jira.js';

const jira = createCloudClient({
  host: 'https://your-domain.atlassian.net',
  auth: {
    type: 'basic',
    email: 'your@email.com',
    apiToken: 'YOUR_API_TOKEN', // Create one: https://id.atlassian.com/manage-profile/security/api-tokens
  },
});

const project = await jira.projects.getProject({ projectIdOrKey: 'YOUR_PROJECT_KEY' });

const issue = await jira.issues.createIssue({
  fields: {
    summary: 'Hello Jira.js!',
    issuetype: { name: 'Task' },
    project: { key: project.key },
  },
});

console.log(`Issue created: ${issue.key}`);
```

`host` is the bare site URL — the API path belongs to the request, not here.

Need more than one surface? Build the client **once** and hand it to each factory. Under OAuth 2.0 this matters: two clients mean two token states, and since Atlassian rotates the refresh token on every refresh, whichever refreshes first invalidates the other's copy.

```typescript
import { createClient } from 'jira.js/core';
import { createAgileClient, createCloudClient } from 'jira.js';

const client = createClient({ host, auth });

const jira = createCloudClient(client);
const agile = createAgileClient(client);
```

### JQL

Since 6.5.0, you can pass a string, an object or a builder expression to `jql`. Use the Cloud client from the quick example to find open work assigned to you or to nobody.

```typescript
import { jql } from 'jira.js';

const mine = jql.field('assignee').eq(jql.func('currentUser'));
const query = mine
  .or({ assignee: { isEmpty: true } })
  .and({ project: 'PROJ', status: { notIn: ['Done', 'Closed'] } })
  .orderByDesc('created');

const page = await jira.issueSearch.searchIssues({ jql: query });
const text = query.toString();
```

```text
(assignee = currentUser() OR assignee IS EMPTY) AND project = "PROJ" AND status NOT IN ("Done", "Closed") ORDER BY created DESC
```

[JQL guide](https://mrrefactoring.github.io/jira.js/guide/jql)

### Iterate over issues

```typescript
const request = jira.issueSearch.searchIssues({ jql: { project: 'PROJ' }, fields: ['summary'] });
const firstPage = await request;

for await (const issue of request) {
  console.log(issue.key, issue.fields?.summary);
}
```

The loop reuses the first page. Stop early with `break`. See [pagination](https://mrrefactoring.github.io/jira.js/guide/pagination) for collection methods and mocks.

The experimental helpers let you compose a search and combine compatible edits into one write.

```typescript
const search = jira.search.where({ project: 'PROJ' }).and({ status: 'Open' }).orderBy('created', 'desc');
const recent = await search.select('summary').limit(10);
const edit = jira.issue('PROJ-1').setSummary('Review estimates').addLabels('triage');
const payload = edit.build();
```

Use `await edit` to apply the change and read the updated issue. See [issue operations](https://mrrefactoring.github.io/jira.js/guide/issue-operations) for custom fields, sequences and Cloud bulk operations.

## Documentation

📚 **Full API reference, guides, and examples** available at:
**[https://mrrefactoring.github.io/jira.js/](https://mrrefactoring.github.io/jira.js/)**

[LLM instructions](https://mrrefactoring.github.io/jira.js/llms.txt) include the JQL builder syntax and examples.

The documentation includes:
- Complete API reference for all endpoints
- TypeScript examples and code samples
- Authentication guides
- Error handling patterns
- Best practices and tips

## Supported APIs

- **Jira Cloud platform API**: issues, projects, users, fields, workflows, schemes
- **Jira Software (Agile) API**: sprint management, boards, backlogs, agile workflows
- **Jira Service Management API**: request handling, queues, customers, organizations
- **Jira Data Center API**: self-hosted Jira, `/rest/api/2` plus the Agile endpoints, from one `createServerClient`
- **Jira Service Management Data Center API**: self-hosted requests, queues and organizations, from `createServiceDeskServerClient`
- **Assets API**: objects, schemas, types and AQL — `createAssetsClient` on Cloud, `createAssetsServerClient` self-hosted
- **Teams API**: teams, their members and external links, at organization level — `createTeamsClient`
- **[Workspace audit events](./docs/guide/administration.md#workspace-audit-events)** — `createAuditLogClient`
- **Organization administration**: directories, users, groups, domains, policies and SCIM provisioning above the site — `createAdminClient`, `createUserManagementClient`, `createUserProvisioningClient`
- **Webhook types**: the events, payloads and headers Jira posts to *you* — `jira.js/webhooks`, types only, no client

There is one Cloud platform surface, generated from Jira's v3 specification. `Version2Client` and `Version3Client` are gone — the difference between them was never the endpoints, it was rich text. Rich-text fields still accept a wiki-markup **string**: that write is routed through Jira's v2 endpoint, which parses the markup server-side, and the result is read back so what you get is a real [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/) document.

```typescript
// Wiki markup — still works, still formats
await jira.issueComments.addComment({
  issueIdOrKey: 'PROJ-1',
  body: 'h2. Heading\n\n*bold* and {code}inline{code}',
});
```

Reads always come back as a document, never as a string. None of that applies to Data Center: it has no ADF, and `createServerClient` hands you wiki markup as a plain string on read just as it takes one on write — a comment's `body` is a `string`, not a document.

### API stability

Methods, parameters and models marked `@experimental` include SDK previews and Atlassian's experimental APIs. They can change or disappear in a minor release without a deprecation period. Use `~6.6.0` to accept only patch updates within 6.6.

A minor release can reflect a change that Atlassian has already made to a stable endpoint. It can also correct a response type when a real Jira response confirms that the previous type was wrong. These corrections can require changes to TypeScript code. Other incompatible SDK changes require a major release. Check the [changelog](./CHANGELOG.md) for affected calls and migration steps. See [API stability](https://mrrefactoring.github.io/jira.js/guide/installation#api-stability) for examples.

## Usage

### Authentication

Authentication is the `auth` field — a discriminated union on `type`.

#### Email and API Token

1. Create an API token: [https://id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens)
2. Configure the client:

```typescript
const jira = createCloudClient({
  host: 'https://your-domain.atlassian.net',
  auth: { type: 'basic', email: 'YOUR@EMAIL.ORG', apiToken: 'YOUR_API_TOKEN' },
});
```

#### Bearer Token

When something else already obtained an access token and you manage its lifetime yourself:

```typescript
const jira = createCloudClient({
  host: 'https://your-domain.atlassian.net',
  auth: { type: 'bearer', token: 'YOUR_ACCESS_TOKEN' },
});
```

Nothing is refreshed for you here — when the token expires, requests fail with `AuthError`.

#### OAuth 2.0

jira.js supports the full Atlassian [OAuth 2.0 (3LO)](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/) flow. Provide refresh credentials and the client refreshes the access token before expiry (and on `401`), collapses concurrent refreshes into one call, persists the rotated refresh token via `onTokenRefresh`, and routes requests through the API gateway (`https://api.atlassian.com/ex/jira/{cloudId}`) — so no `host` is needed. `clientSecret` and refresh are **server-side only**.

```typescript
const jira = createCloudClient({
  // no `host` — the cloudId is resolved automatically (pass `siteUrl` or `cloudId` to pin it)
  auth: {
    type: 'oauth2',
    accessToken: 'CURRENT_ACCESS_TOKEN',
    refreshToken: 'CURRENT_REFRESH_TOKEN',
    clientId: 'YOUR_CLIENT_ID',
    clientSecret: 'YOUR_CLIENT_SECRET',
    expiresAt: Date.now() + 3600 * 1000, // optional; epoch milliseconds
    onTokenRefresh: async ({ accessToken, refreshToken, expiresAt }) => {
      await saveTokens({ accessToken, refreshToken, expiresAt }); // persist the rotated tokens
    },
  },
});
```

**Persisting the rotated refresh token is not optional** — Atlassian invalidates the previous one on every refresh.

jira.js also exports stateless helpers for the authorization-code flow — `generateAuthorizationUrl`, `exchangeAuthorizationCode`, `refreshOAuth2Token`, `getAccessibleResources`, `parseCallbackUrl`. See the [step-by-step OAuth 2.0 guide](https://mrrefactoring.github.io/jira.js/guide/oauth2-authentication).

#### Jira Data Center

`createServerClient` takes a different set of strategies. Data Center has no API tokens, so the Cloud pair of `email` and `apiToken` does not apply — it compiles, and then answers `401`. Cloud OAuth 2.0 (3LO) does not apply either: it resolves a cloud id and routes through `api.atlassian.com`, so a client built with it never reaches the host you passed.

```typescript
// A personal access token — available since Jira 8.14, and the only way in on a default Jira 11 instance
const jira = createServerClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'bearer', token: 'YOUR_PERSONAL_ACCESS_TOKEN' },
});

// A local account — `username`, not `email`. Jira 11 disables basic authentication by default.
const jiraBasic = createServerClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'basic', username: 'jdoe', password: 'hunter2' },
});
```

OAuth 2.0 against the instance's own authorization server is `{ type: 'oauth2Server', ... }`, with `generateServerAuthorizationUrl`, `exchangeServerAuthorizationCode` and `refreshServerOAuth2Token` beside it. See the [Data Center guide](https://mrrefactoring.github.io/jira.js/guide/data-center).

> **JWT (Atlassian Connect) is not supported in 6.0** and has no replacement. If you authenticate Connect installations with a shared secret, stay on `jira.js@5` — see [MIGRATION.md](./MIGRATION.md). Atlassian Connect [reaches end of support on January 31, 2027](https://www.atlassian.com/blog/development/getting-ready-for-connect-end-of-support).

### Error Handling

Every failure arrives as one of the library's own error types, each with a predicate:

```typescript
import { isNotFoundError, isRateLimitError } from 'jira.js';

try {
  await jira.issues.getIssue({ issueIdOrKey: 'INVALID-123' });
} catch (error) {
  if (isNotFoundError(error)) return null;

  if (isRateLimitError(error) && error.retryAfterMs) {
    await new Promise(resolve => setTimeout(resolve, error.retryAfterMs));
  }

  throw error;
}
```

| Error | When | Extra |
| --- | --- | --- |
| `ApiError` | Any non-2xx; base of the ones below | `status`, `statusText`, `body` |
| `AuthError` | `401`, or any status Jira answered while refusing the credentials | `status` is what was on the wire |
| `ScopeError` | `401`, token lacks the scope | |
| `ForbiddenError` | `403` | |
| `NotFoundError` | `404` | |
| `RateLimitError` | `429` | `retryAfterMs` |
| `ServerError` | `5xx` | |
| `NetworkError` | Request never completed | `code` |
| `OAuthError` | The token flow failed | |
| `ConfigError` | Impossible client configuration | |
| `SchemaMismatchError` | 2xx of the wrong shape | `report` |

An aborted request is the one failure that is not one of these: the reason you passed to `abort()` is rethrown exactly as it is, so `error.name === 'AbortError'` and `error === signal.reason` both hold.

Use the predicates rather than `instanceof`: they read a branded symbol instead of walking the prototype chain, so they keep working when a bundler splits chunks, when minification renames classes, and when two copies of the package end up in one `node_modules`.

Retries are off by default. `retry: { maxAttempts, initialDelayMs, backoffFactor }` opts in for network errors and `502`/`503`/`504` only — never `4xx`, never other `5xx`.

**A dead token does not always arrive as a `401`.** Around a quarter of Jira's operations can be reached anonymously, and on those an expired or revoked API token does not fail the request — Jira serves it as the anonymous user and says so only in the `X-Seraph-LoginReason` header. What you get back is a well-formed, successful response containing whatever an anonymous visitor is allowed to see, which for most sites is nothing:

```typescript
// With a dead token, before 6.3: no error, and an empty list.
const projects = await jira.projects.searchProjects();
// { total: 0, isLast: true, values: [] }
```

The client now reads that header and throws `AuthError` whenever the credentials were refused, whatever status came with it. `error.status` records the status that actually arrived — `200` in the case above — rather than a `401` that never happened.

### Cancelling a Request

Every method takes an optional `AbortSignal` as its last argument. It reaches `fetch`, and it also cuts short any retry back-off the client is waiting out:

```typescript
await jira.issues.getIssue({ issueIdOrKey: 'PROJ-1' }, { signal: AbortSignal.timeout(5_000) });

// Operations that take no parameters take the options in their place
await jira.announcementBanner.getBanner({ signal });

// ...and so do the ones whose parameters are all optional, after an empty object
await jira.projects.searchProjects({}, { signal });
```

The reason is rethrown untouched rather than wrapped, so a `TimeoutError` from `AbortSignal.timeout()` stays a `TimeoutError`, and a reason of your own comes back as the object you passed.

### Custom `fetch`

The transport has one seam: the `fetch` it calls. Replace it to log, to trace, to route through a proxy, or to record fixtures — the client hands it the URL and the `RequestInit` it built, including the headers it derived from `auth`:

```typescript
const jira = createCloudClient({
  host,
  auth,
  fetch: async (url, init) => {
    const started = performance.now();
    const response = await fetch(url, init);

    console.log(`${init.method ?? 'GET'} ${url} → ${response.status} in ${Math.round(performance.now() - started)}ms`);

    return response;
  },
});
```

```typescript
import { fetch as undiciFetch, ProxyAgent } from 'undici';

const dispatcher = new ProxyAgent(process.env.HTTPS_PROXY!);

const jira = createCloudClient({
  host,
  auth,
  fetch: (url, init) => undiciFetch(url, { ...init, dispatcher }),
});
```

The OAuth 2.0 token and cloud-id calls go through it too, so a proxy covers the whole flow rather than working until the first refresh. The flip side: a wrapper that logs request bodies will see `client_secret` and `refresh_token` on the token call.

`headers` is the other way in, for something constant: `createCloudClient({ host, auth, headers: { 'X-Trace-Id': traceId } })`. Per-request headers win over it, and it wins over the `Authorization` header the client derives — so setting `Authorization` there silently replaces `auth`, refresh included.

### Response Validation

Every response is checked against a schema. When one does not match, the library **does not throw**: the body comes back unvalidated and the problem is reported once per distinct field, on stderr.

```
[jira.js] GET /rest/api/3/project/{projectIdOrKey}/role answered with something the schema
does not describe: at `10002`, expected string, got number. The response is returned
unvalidated.
```

The shapes Jira sends depend on things a library cannot see — your site's locale, which features are on, team-managed versus company-managed projects, an enum Atlassian grew this week. A schema here being wrong about one of those is not your bug and should not stop your program.

```typescript
const jira = createCloudClient({
  host,
  auth,
  onSchemaMismatch: 'warn', // 'silent' | 'throw' | (report) => void
});
```

Use `'throw'` in a test suite, where a mismatch *is* the thing under test. The report names field paths and types and **never the values at them** — it is meant to be pasted into an issue. See the [Response Validation guide](https://mrrefactoring.github.io/jira.js/guide/response-validation).

### API Structure

Access endpoints using the `client.<group>.<method>` pattern:

```typescript
// Get all projects
const projects = await jira.projects.searchProjects();

// Create a sprint (Agile surface)
const sprint = await agile.sprint.createSprint({ name: 'Q4 Sprint' });
```

**Available API groups:**
<details>
  <summary>🔽 Agile Cloud API</summary>

  - [backlog](https://developer.atlassian.com/cloud/jira/software/rest/api-group-backlog/#api-group-backlog)
  - [board](https://developer.atlassian.com/cloud/jira/software/rest/api-group-board/#api-group-board)
  - [builds](https://developer.atlassian.com/cloud/jira/software/rest/api-group-builds/#api-group-builds)
  - [deployments](https://developer.atlassian.com/cloud/jira/software/rest/api-group-deployments/#api-group-deployments)
  - [developmentInformation](https://developer.atlassian.com/cloud/jira/software/rest/api-group-development-information/#api-group-development-information)
  - [devopsComponents](https://developer.atlassian.com/cloud/jira/software/rest/api-group-devops-components/#api-group-devops-components)
  - [epic](https://developer.atlassian.com/cloud/jira/software/rest/api-group-epic/#api-group-epic)
  - [featureFlags](https://developer.atlassian.com/cloud/jira/software/rest/api-group-feature-flags/#api-group-feature-flags)
  - [issue](https://developer.atlassian.com/cloud/jira/software/rest/api-group-issue/#api-group-issue)
  - [operations](https://developer.atlassian.com/cloud/jira/software/rest/api-group-operations/#api-group-operations)
  - [remoteLinks](https://developer.atlassian.com/cloud/jira/software/rest/api-group-remote-links/#api-group-remote-links)
  - [securityInformation](https://developer.atlassian.com/cloud/jira/software/rest/api-group-security-information/#api-group-security-information)
  - [sprint](https://developer.atlassian.com/cloud/jira/software/rest/api-group-sprint/#api-group-sprint)
</details>

<details>
  <summary>🔽 Jira Cloud platform API</summary>

  - [api](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-other-operations/#api-group-other-operations)
  - [announcementBanner](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-announcement-banner/#api-group-announcement-banner)
  - [appDataPolicy](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-app-data-policies/#api-group-app-data-policies)
  - [applicationRoles](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-application-roles/#api-group-application-roles)
  - [appMigration](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-app-migration/#api-group-app-migration)
  - [auditRecords](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-audit-records/#api-group-audit-records)
  - [avatars](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-group-avatars)
  - [classificationLevels](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-classification-levels/#api-group-classification-levels)
  - [dashboards](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-dashboards/#api-group-dashboards)
  - [filters](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-filters/#api-group-filters)
  - [fieldSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes)
  - [filterSharing](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-filter-sharing/#api-group-filter-sharing)
  - [groupAndUserPicker](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-group-and-user-picker/#api-group-group-and-user-picker)
  - [groups](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-groups/#api-group-groups)
  - [instanceInformation](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-instance-information/#api-group-instance-information)
  - [issues](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-group-issues)
  - [issueAttachments](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-attachments/#api-group-issue-attachments)
  - [issueBulkOperations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-bulk-operations/#api-group-issue-bulk-operations)
  - [issueComments](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-comments/#api-group-issue-comments)
  - [issueCustomFieldAssociations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-custom-field-associations/#api-group-issue-custom-field-associations)
  - [issueCustomFieldConfigurationApps](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-custom-field-configuration--apps-/#api-group-issue-custom-field-configuration--apps-)
  - [issueCommentProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-comment-properties/#api-group-issue-comment-properties)
  - [issueFields](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/#api-group-issue-fields)
  - [issueFieldConfigurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/#api-group-issue-field-configurations)
  - [issueCustomFieldContexts](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-custom-field-contexts/#api-group-issue-custom-field-contexts)
  - [issueCustomFieldOptions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-custom-field-options/#api-group-issue-custom-field-options)
  - [issueCustomFieldOptionsApps](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-custom-field-options--apps-/#api-group-issue-custom-field-options--apps-)
  - [issueCustomFieldValuesApps](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-custom-field-values--apps-/#api-group-issue-custom-field-values--apps-)
  - [issueLinks](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-links/#api-group-issue-links)
  - [issueLinkTypes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-link-types/#api-group-issue-link-types)
  - [issueNavigatorSettings](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-navigator-settings/#api-group-issue-navigator-settings)
  - [issueNotificationSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-notification-schemes/#api-group-issue-notification-schemes)
  - [issuePriorities](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-priorities/#api-group-issue-priorities)
  - [issueProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-properties/#api-group-issue-properties)
  - [issueRedaction](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-redaction/#api-group-issue-redaction)
  - [issueRemoteLinks](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-remote-links/#api-group-issue-remote-links)
  - [issueResolutions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-resolutions/#api-group-issue-resolutions)
  - [issueSearch](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-search/#api-group-issue-search)
  - [issueSecurityLevel](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-security-level/#api-group-issue-security-level)
  - [issueSecuritySchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-security-schemes/#api-group-issue-security-schemes)
  - [issueTypes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-types/#api-group-issue-types)
  - [issueTypeSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-schemes/#api-group-issue-type-schemes)
  - [issueTypeScreenSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-screen-schemes/#api-group-issue-type-screen-schemes)
  - [issueTypeProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-properties/#api-group-issue-type-properties)
  - [issueVotes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-votes/#api-group-issue-votes)
  - [issueWatchers](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-watchers/#api-group-issue-watchers)
  - [issueWorklogs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-worklogs/#api-group-issue-worklogs)
  - [issueWorklogProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-worklog-properties/#api-group-issue-worklog-properties)
  - [jiraExpressions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jira-expressions/#api-group-jira-expressions)
  - [jiraSettings](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jira-settings/#api-group-jira-settings)
  - [jql](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jql/#api-group-jql)
  - [jqlFunctionsApps](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jql-functions--apps-/#api-group-jql-functions--apps-)
  - [labels](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-labels/#api-group-labels)
  - [licenseMetrics](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-license-metrics/#api-group-license-metrics)
  - [migrationOfConnectModulesToForge](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-migration-of-connect-modules-to-forge/#api-group-migration-of-connect-modules-to-forge)
  - [myself](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-myself/#api-group-myself)
  - [permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permissions/#api-group-permissions)
  - [permissionSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#api-group-permission-schemes)
  - [plans](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-plans/#api-group-plans)
  - [prioritySchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-priority-schemes/#api-group-priority-schemes)
  - [projects](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-projects/#api-group-projects)
  - [projectTemplates](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-templates/#api-group-project-templates)
  - [projectAvatars](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-avatars/#api-group-project-avatars)
  - [projectCategories](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-categories/#api-group-project-categories)
  - [projectClassificationLevels](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-classification-levels/#api-group-project-classification-levels)
  - [projectComponents](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-components/#api-group-project-components)
  - [projectEmail](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-email/#api-group-project-email)
  - [projectFeatures](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-features/#api-group-project-features)
  - [projectKeyAndNameValidation](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-key-and-name-validation/#api-group-project-key-and-name-validation)
  - [projectPermissionSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-permission-schemes/#api-group-project-permission-schemes)
  - [projectProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-properties/#api-group-project-properties)
  - [projectRoles](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-roles/#api-group-project-roles)
  - [projectRoleActors](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-role-actors/#api-group-project-role-actors)
  - [projectTypes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-types/#api-group-project-types)
  - [projectVersions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-project-versions/#api-group-project-versions)
  - [screens](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/#api-group-screens)
  - [screenTabs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tabs/#api-group-screen-tabs)
  - [screenTabFields](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/#api-group-screen-tab-fields)
  - [screenSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/#api-group-screen-schemes)
  - [serverInfo](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-server-info/#api-group-server-info)
  - [serviceRegistry](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-service-registry/#api-group-service-registry)
  - [status](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-status/#api-group-status)
  - [tasks](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-group-tasks)
  - [teamsInPlan](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-teams-in-plan/#api-group-teams-in-plan)
  - [timeTracking](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-time-tracking/#api-group-time-tracking)
  - [uiModificationsApps](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-ui-modifications--apps-/#api-group-ui-modifications--apps-)
  - [users](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-users/#api-group-users)
  - [userNavProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-other-operations/#api-group-other-operations)
  - [userProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-user-properties/#api-group-user-properties)
  - [userSearch](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-user-search/#api-group-user-search)
  - [webhooks](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-group-webhooks)
  - [workflows](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/#api-group-workflows)
  - [workflowTransitionRules](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-group-workflow-transition-rules)
  - [workflowSchemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-schemes/#api-group-workflow-schemes)
  - [workflowSchemeProjectAssociations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-scheme-project-associations/#api-group-workflow-scheme-project-associations)
  - [workflowSchemeDrafts](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-scheme-drafts/#api-group-workflow-scheme-drafts)
  - [workflowStatuses](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-statuses/#api-group-workflow-statuses)
  - [workflowStatusCategories](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-status-categories/#api-group-workflow-status-categories)
  - [workflowTransitionProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-properties/#api-group-workflow-transition-properties)
  - [appProperties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-app-properties/#api-group-app-properties)
  - [dynamicModules](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-dynamic-modules/#api-group-dynamic-modules)
</details>

<details>
  <summary>🔽 Service Desk API</summary>

  - [customer](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-customer/)
  - [info](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-info/#api-group-info)
  - [insight](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-insight/#api-group-insight)
  - [knowledgeBase](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-knowledgebase/#api-group-knowledgebase)
  - [organizations](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-organization/#api-group-organization)
  - [request](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-request/#api-group-request)
  - [requestType](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-requesttype/#api-group-requesttype)
  - [serviceDesk](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-group-servicedesk)
</details>

See the full endpoint reference in the [API documentation](https://mrrefactoring.github.io/jira.js/).

## Tree Shaking & Bundle Optimization

The package declares `"sideEffects": false` and ships one module per source file, so a bundler can drop everything you do not import.

`createCloudClient` is convenient and expensive: it wires up every endpoint on the platform surface. For a bundle that calls a handful of endpoints, compose the client yourself from the flat functions instead:

```typescript
import { createClient } from 'jira.js/core';
import { getIssue, createIssue } from 'jira.js/cloud';
import { createSprint } from 'jira.js/agile';

const client = createClient({
  host: 'https://your-domain.atlassian.net',
  auth: { type: 'basic', email, apiToken },
});

const issue = await getIssue(client, { issueIdOrKey: 'KEY-1' });
```

Every function takes the client as its first argument — the same client the factories build, so the two styles mix freely.

| Import | Contents |
| --- | --- |
| `jira.js` | The twelve factories, error types and predicates, OAuth helpers |
| `jira.js/core` | `createClient`, transport, errors, OAuth, multipart helpers |
| `jira.js/cloud` | Platform API functions and response types |
| `jira.js/cloud/models` | Platform API response types on their own |
| `jira.js/cloud/parameters` | Platform API request parameter types |
| `jira.js/agile` | Agile API functions and response types |
| `jira.js/agile/models` | Agile API response types on their own |
| `jira.js/agile/parameters` | Agile API request parameter types |
| `jira.js/serviceDesk` | Service Management functions and response types |
| `jira.js/serviceDesk/models` | Service Management response types on their own |
| `jira.js/serviceDesk/parameters` | Service Management request parameter types |
| `jira.js/server` | Data Center functions and response types |
| `jira.js/server/models` | Data Center response types on their own |
| `jira.js/server/parameters` | Data Center request parameter types |
| `jira.js/serviceDeskServer` | Service Management Data Center functions and response types |
| `jira.js/serviceDeskServer/models` | Service Management Data Center response types on their own |
| `jira.js/serviceDeskServer/parameters` | Service Management Data Center request parameter types |
| `jira.js/assetsServer` | Assets Data Center functions and response types |
| `jira.js/assetsServer/models` | Assets Data Center response types on their own |
| `jira.js/assetsServer/parameters` | Assets Data Center request parameter types |
| `jira.js/assets` | Assets Cloud functions and response types |
| `jira.js/assets/models` | Assets Cloud response types on their own |
| `jira.js/assets/parameters` | Assets Cloud request parameter types |
| `jira.js/teams` | Teams functions and response types |
| `jira.js/teams/models` | Teams response types on their own |
| `jira.js/teams/parameters` | Teams request parameter types |
| `jira.js/auditLog` | Workspace Events functions and response types |
| `jira.js/auditLog/models` | Workspace Events response types |
| `jira.js/auditLog/parameters` | Workspace Events request parameter types |
| `jira.js/admin` | Organization API functions and response types |
| `jira.js/admin/models` | Organization API response types on their own |
| `jira.js/admin/parameters` | Organization API request parameter types |
| `jira.js/userManagement` | User management functions and response types |
| `jira.js/userManagement/models` | User management response types on their own |
| `jira.js/userManagement/parameters` | User management request parameter types |
| `jira.js/userProvisioning` | SCIM provisioning functions and response types |
| `jira.js/userProvisioning/models` | SCIM provisioning response types on their own |
| `jira.js/userProvisioning/parameters` | SCIM provisioning request parameter types |
| `jira.js/webhooks` | The events, payloads and headers Jira posts to you, and the signature check |
| `jira.js/browser` | Prebuilt browser bundle |

The surface subpaths carry the response types alongside the functions, so a type-only import costs nothing at runtime. Request parameter types sit one level down, because a parameter and a model occasionally share a name:

```typescript
import type { Issue } from 'jira.js/cloud';
import type { GetIssue } from 'jira.js/cloud/parameters';
```

The twelve surfaces are not re-exported from the root — they collide on a handful of names, so import from the one you mean.

> Deep imports need an `exports`-aware resolver: `moduleResolution: "bundler"`, `"node16"` or `"nodenext"`. The legacy `"node"` resolution cannot see them, and cannot load an ESM-only package either.

Schemas are the bulk of the package — each response type carries the schema it is validated against — so the saving is roughly proportional to how much of the API you leave out.

## Use Cases

Jira.js is perfect for:

- 🔄 **CI/CD Integration**: Automate issue creation and updates in your deployment pipelines
- 🤖 **Automation Scripts**: Build custom automation for Jira workflows and processes
- 📊 **Reporting & Analytics**: Extract and analyze Jira data for custom dashboards
- 🔗 **Webhook Handlers**: Process Jira webhooks and integrate with external systems
- 🛠️ **Custom Tools**: Build admin tools, migration scripts, and custom Jira applications
- 📱 **Browser Apps**: Create browser-based Jira management interfaces
- 🔌 **Third-Party Integrations**: Connect Jira with other services and platforms

## Common Questions (FAQ)

**Q: Does this cover Assets?**  
A: Yes, since 6.3, on both deployments. `createAssetsClient` covers the [Assets Cloud REST API](https://developer.atlassian.com/cloud/assets/rest/) — it takes a `workspaceId` and its own configuration, because Assets answers on `api.atlassian.com` rather than on your site. `createAssetsServerClient` covers the self-hosted one and takes the same client as every other Data Center surface. See the [Assets guide](https://mrrefactoring.github.io/jira.js/guide/assets).

**Q: Does this work with Jira Server/Data Center?**  
A: Yes, since 6.3. Use `createServerClient` for self-hosted Jira 10.0 and later — see the [Data Center guide](https://mrrefactoring.github.io/jira.js/guide/data-center). It is a separate surface from the Cloud one, because the two APIs differ in more than their host. Jira 9.x is not supported: Atlassian never published a specification for it, and the line reached end of life in June 2026.

**Q: Why do I get a 400 when I set `assignee` while creating an issue?**  
A: Because the field is not on that project's create screen — the library sends `fields` through untouched. `GET /rest/api/3/issue/createmeta/{projectKey}/issuetypes/{issueTypeId}` lists what the project accepts on create; if `assignee` is missing from it, either add it to the create screen in the project settings or assign afterwards with `issues.assignIssue({ issueIdOrKey, accountId })`. The shape itself is `{ fields: { assignee: { id: accountId } } }`, and Jira names the real cause in the response body, which reaches you as `error.body`. Creating an issue as deliberately unassigned is not something the API supports at all.

**Q: Where do I get my `cloudId` or `orgId`?**  
A: From `getTenantContext`, since Atlassian publishes no REST endpoint for either. `const { cloudId, orgId } = await getTenantContext(client);` — it takes the client you already built and asks the GraphQL gateway, which is the documented way. `orgId` is the one the [Teams](https://mrrefactoring.github.io/jira.js/guide/teams) API takes, and it names the organization your site belongs to rather than the site. Neither changes, so resolve once at start-up and keep the answer. Not available under OAuth 2.0 (3LO) — see the [Tenant Context guide](https://mrrefactoring.github.io/jira.js/guide/tenant-context).

**Q: How do I name the type of a call's parameters?**  
A: Import it from the surface's `parameters` subpath: `import type { CreateIssue } from 'jira.js/cloud/parameters';`. Response types come from the surface itself — `import type { Issue } from 'jira.js/cloud';` — because a parameter and a model occasionally share a name.

**Q: Is TypeScript required?**  
A: No, but TypeScript is fully supported with comprehensive type definitions. You can use Jira.js with plain JavaScript too.

**Q: Can I use this in the browser?**  
A: Yes. The package is browser-safe throughout and ships a prebuilt bundle at `jira.js/browser`. Calling Jira directly from a page is usually blocked by CORS and exposes credentials to anyone with devtools, so this suits extensions, Forge apps and proxied setups rather than putting an API token in a web app.

**Q: How do I handle authentication?**  
A: Email + API token, a bearer token, or OAuth 2.0 (3LO) with automatic refresh. See the [Authentication](#authentication) section above.

**Q: Can I still use CommonJS?**  
A: No. 6.0 is ESM-only — `require('jira.js')` does not work. From a CommonJS module, use a dynamic `await import('jira.js')`, or stay on `jira.js@5`.

**Q: What happened to JWT / Atlassian Connect?**  
A: It was removed in 6.0 and has no replacement. Stay on `jira.js@5`, which receives security fixes and fixes for critical regressions through January 31, 2027.

**Q: A response failed validation. Is that a bug in my code?**  
A: Usually not. It means the schema shipped here is behind what your Jira actually sends. By default the body is returned anyway and the problem is reported once — please [open an issue](https://github.com/MrRefactoring/jira.js/issues/new) with the report, which contains field paths and types and no values from your data.

## Other Products

Explore our other Atlassian integration libraries:
- [Confluence.js](https://github.com/MrRefactoring/confluence.js) - Interact with Confluence API
- [Trello.js](https://github.com/MrRefactoring/trello.js) - Trello API integration

## Contributing

Contributions are welcome. One thing to know first: most of `src/` — every `api`, `models` and `parameters` directory, and `src/core` — is generated from Atlassian's OpenAPI documents by [apis-code-gen](https://github.com/MrRefactoring/apis-code-gen), and a change made there is overwritten on the next regeneration. [CONTRIBUTING.md](./CONTRIBUTING.md) says which repository a fix belongs in and how to run the checks. For major changes, open an issue first.

## License

MIT License © MrRefactoring  
See [LICENSE](https://github.com/mrrefactoring/jira.js/blob/master/LICENSE) for details.

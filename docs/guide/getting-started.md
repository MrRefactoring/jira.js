# Getting Started

`jira.js` is a TypeScript client for the Atlassian Jira Cloud and Data Center REST APIs. It runs in [Node.js](https://nodejs.org/) and browsers.

The package has clients for these APIs.

- **[Jira Cloud platform](https://developer.atlassian.com/cloud/jira/platform/rest/)** for issues, projects, fields, and workflows
- **[Jira Agile](https://developer.atlassian.com/cloud/jira/software/rest/intro/)** for boards, sprints, and backlogs
- **[Jira Service Management](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro/)** for requests, queues, and organizations
- **[Assets](https://developer.atlassian.com/cloud/assets/rest/)** for objects, schemas, types, and AQL in Cloud and Data Center
- **[Teams](https://developer.atlassian.com/platform/teams/rest/v1/)** for teams, team members, and external links
- **[Organization APIs](https://developer.atlassian.com/cloud/admin/organization/rest/)** for directories, users, groups, domains, policies, and SCIM
- **[Jira Data Center](https://developer.atlassian.com/server/jira/platform/rest/)** for self-hosted platform and Agile endpoints in one client
- **[Jira Service Management Data Center](https://developer.atlassian.com/server/jira-servicedesk/rest/)** for self-hosted requests, queues, request types, and organizations

The package uses different clients for the Cloud and Data Center APIs. Refer to [Jira Data Center](./data-center).

## Install

```bash
npm install jira.js
```

Refer to [Installation](./installation) for requirements and changes in version 6.0.

## Make a client {#create-a-client}

Each API has a client factory. For the Jira Cloud platform API, use `createCloudClient`.

```typescript
import { createCloudClient } from 'jira.js';

const jira = createCloudClient({
  host: 'https://your-domain.atlassian.net',
  auth: {
    type: 'basic',
    email: 'email@example.com',
    apiToken: 'YOUR_API_TOKEN',
  },
});
```

Set `host` to the site URL. The client adds the API path to the URL for each request.

Generate an API token at [id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens).

If you use more than one of the three Jira Cloud site APIs, make one shared client. Supply the shared client to each factory. With OAuth 2.0, each client has a different token state. Atlassian gives the client a new refresh token on each refresh and invalidates the previous token. Thus, a second client with the previous token cannot refresh.

```typescript
import { createClient } from 'jira.js/core';
import { createAgileClient, createCloudClient } from 'jira.js';

const client = createClient({ host, auth });

const jira = createCloudClient(client);
const agile = createAgileClient(client);
```

The shared client can send requests to the Jira Cloud platform, Agile, and Service Management APIs. Each other API has a different configuration.

- **Assets.** The API uses a different host and a `workspaceId`. Refer to [Assets](./assets).
- **Teams.** The API uses the site host. The Teams client uses only an API token or a bearer token. Refer to [Teams](./teams).
- **Organization APIs.** These three APIs use `api.atlassian.com` and an organization key. Refer to [Organization Administration](./administration).
- **Data Center.** The API uses `/rest/api/2` on your instance and uses the credentials for that instance. Use `createServerClient`. Refer to [Jira Data Center](./data-center).

## Make your first request

Each endpoint method returns a promise.

```typescript
// Who am I?
const me = await jira.myself.getCurrentUser();
console.log(me.displayName);

// Search with JQL
const { issues } = await jira.issueSearch.searchIssuesPost({
  jql: 'project = TEST AND statusCategory != Done ORDER BY created DESC',
  maxResults: 20,
});

for (const issue of issues ?? []) {
  console.log(issue.key, issue.fields?.summary);
}
```

## Text formats {#rich-text}

The comment body and issue description fields use [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).

To send wiki markup, supply a string. The client sends the string to the Jira v2 endpoint. Jira parses the string on the server, and the client reads the result as a document.

```typescript
// Wiki markup — still works, still formats
await jira.issueComments.addComment({
  issueIdOrKey: 'TEST-1',
  body: 'h2. Heading\n\n*bold* and {code}inline{code}',
});
```

To edit a Cloud comment, pass the comment ID alongside the new body. As with `addComment`, the body accepts wiki markup or an ADF document.

```typescript
await jira.issueComments.updateComment({
  issueIdOrKey: 'TEST-1',
  id: '10001',
  body: 'Updated *comment*',
  notifyUsers: false,
});
```

Since 6.7.0 the nested form `body: { body: text, visibility, properties }` is deprecated. Move `visibility` and `properties` alongside `body`. Existing nested calls continue to work.

Read requests always return the field as a document.

## Next steps

- [Authentication](./authentication) — API tokens and OAuth 2.0 (3LO)
- [Assets](./assets) — the configuration management database and its client
- [Teams](./teams) — teams in the organization and the `orgId` for organization operations
- [Organization Administration](./administration) — organization-level directories, users, groups, and SCIM
- [Jira Data Center](./data-center) — the Data Center API and its authentication
- [Error Handling](./error-handling) — error types and predicates
- [Response Validation](./response-validation) — response schemas and schema mismatches
- [Tree-Shaking](./tree-shaking) — bundle size
- [API Reference](/api/) — endpoints, parameters, and models

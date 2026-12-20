# Jira Service Management Data Center

`createServiceDeskServerClient` gives access to 61 Jira Service Management Data Center endpoints at `/rest/servicedeskapi`.
These endpoints manage customer requests, comments, participants, SLAs, queues, request types, permissions, organizations, portals, approvals, and customer transitions.

```typescript
import { createServiceDeskServerClient } from 'jira.js';

const serviceDesk = createServiceDeskServerClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'bearer', token: 'YOUR_PERSONAL_ACCESS_TOKEN' },
});

const desks = await serviceDesk.serviceDesks.getServiceDesks();
const requests = await serviceDesk.customerRequests.getMyCustomerRequests();
```

The Cloud factory is `createServiceDeskClient`. The Data Center and Cloud APIs have different endpoints.

## Supported versions

The library uses the Jira Service Management Data Center 11.3 specification (version 11.3.15).
The client operates with **Service Management Data Center version 10.0 or higher**.

Atlassian supplies one Jira Service Management specification with 3 APIs.
The library uses this document for Service Desk and [Assets](/guide/assets) at `/rest/assets/1.0`.
It uses the Jira platform document for [`createServerClient`](/guide/data-center).

## Authentication

Service Management Data Center uses the same authentication methods as the Jira Data Center platform.
Use a shared client for the factories.

```typescript
import { createClient } from 'jira.js/core';
import { createServerClient, createServiceDeskServerClient, createAssetsServerClient } from 'jira.js';

const client = createClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'bearer', token: 'YOUR_PERSONAL_ACCESS_TOKEN' },
});

const jira = createServerClient(client);
const serviceDesk = createServiceDeskServerClient(client);
const assets = createAssetsServerClient(client);
```

Refer to [the Data Center guide](/guide/data-center#authentication) for personal access tokens, username and password, and OAuth 2.0.

## Licensing

A Jira Service Management license is necessary for the Service Desk API.
Without it, `/rest/servicedeskapi` endpoints return `403` with an HTML page. This includes requests from an administrator with correct credentials.
`getInfo` is an exception. It returns the license status in `isLicensedForUse`.

```typescript
const info = await serviceDesk.info.getInfo();

if (!info.isLicensedForUse) {
  // Nothing else on this surface will answer.
}
```

Jira Service Management includes Assets. The Assets REST API does not validate the Service Management license.
`/rest/assets/1.0` is available on the Service Management image with a Jira Software license.

## Paginated responses

Operations that list items return `Page<T>`. These responses use the same format as other `jira.js` APIs.

```typescript
const queues = await serviceDesk.queues.getQueues({ serviceDeskId: '1' });

for (const queue of queues.values ?? []) {
  console.log(queue.name);
}
```

The Data Center specification gives 18 response schemas for this format. `jira.js` uses `Page<T>` for them.

## A local instance

The repository contains a Service Management instance for live tests.
You can start the test instances at the same time. Jira Software uses port 8080. Service Management uses port 8081.

```bash
pnpm jsm-dc:up     # start it, run the setup wizard, seed a service desk
pnpm test:live:jsm # run the Service Management suites against it
pnpm jsm-dc:down   # stop it and delete its data
```

The Jira Software image, `atlassian/jira-software`, does not include Service Management or Assets.
The Service Management test image does not include the boards and sprints for the Jira platform tests.
The default Service Management image uses version 11.3.12. Refer to the [Data Center guide](./data-center) for the Jira Software instance.

Use a Service Management timebomb license. With a Jira Software license, `/rest/servicedeskapi` returns `403` and `/rest/assets/1.0` is available.
The default maximum heap size is 3 GB for the Service Management container. With less memory, the first start can take more time.

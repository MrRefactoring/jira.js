# Tenant context

Jira Cloud APIs use 3 identifiers for a site or its organization.

| | Identifies | Where to use it |
|---|---|---|
| `hostName` | Site URL without the scheme | Client configuration |
| `cloudId` | Site | `api.atlassian.com/ex/jira/{cloudId}`, Connect and Forge apps |
| `orgId` | Organization | [Teams API](./teams) |

An organization can contain more than 1 site. The Atlassian documentation gives the GraphQL gateway for these identifiers.
`getTenantContext` uses this gateway. Atlassian does not supply REST endpoints for these identifiers.

```typescript
import { createClient, getTenantContext } from 'jira.js/core';

const client = createClient({
  host: 'https://your-domain.atlassian.net',
  auth: { type: 'basic', email: 'you@example.com', apiToken: 'YOUR_API_TOKEN' },
});

const { cloudId, orgId, hostName } = await getTenantContext(client);
```

The function uses the client's proxy, retry policy, and custom `fetch`.
You can also use a configuration object.

```typescript
const { orgId } = await getTenantContext({ host, auth });
```

The identifiers stay the same for the life of a site. Get the identifiers one time when the app starts.
Store the result for the next requests.

## Restrictions {#where-it-does-not-work}

**OAuth 2.0 (3LO).** A site host is necessary for the GraphQL gateway. A 3LO client selects the host for each request from the resources that the token gives access to.
`getTenantContext` throws a `ConfigError` if the client has no fixed host.
The 3LO client uses the `cloudId` to route requests.
You cannot get the `orgId` through this function with a 3LO client.

**Data Center.** A self-hosted instance operates independently of Atlassian Cloud organizations.
It has no GraphQL gateway. A request to this endpoint returns `404`.

## Error handling {#handling-failure}

The gateway can report errors in an HTTP `200` response body.
`getTenantContext` reads these errors and throws an error.

```typescript
import { isConfigError, isNotFoundError, isApiError } from 'jira.js/core';

try {
  const { orgId } = await getTenantContext(client);
} catch (error) {
  if (isConfigError(error)) {
    // No host to ask about — an OAuth 2.0 client, or one written by hand.
  } else if (isNotFoundError(error)) {
    // Atlassian does not know this site.
  } else if (isApiError(error)) {
    // The gateway refused; `error.status` carries the status it reported, not the 200 it answered with.
  }
}
```

# Assets

Assets is the configuration management database in Jira Service Management.
It contains objects, schemas, and object types. Use AQL to find objects.
`jira.js` supplies a client for each Assets API.

| Deployment | Client | Endpoints | API location |
|---|---|---|---|
| Cloud | `createAssetsClient` | 60 | `api.atlassian.com`, One workspace for each client |
| Data Center | `createAssetsServerClient` | 58 | Your instance, at `/rest/assets/1.0` |

Data Center has operations for attachments, comments, archiving, restoring, QR codes, and index control.
Cloud has operations for import sources for integrations, tenant usage, and global configuration.
The clients use the same method names for equivalent endpoints.

## Assets on Cloud

The Assets client uses an Assets configuration.
The base URL is `https://api.atlassian.com/ex/jira/{cloudId}/jsm/assets/workspace/{workspaceId}/v1`.

```typescript
import { createServiceDeskClient, createAssetsClient } from 'jira.js';

const auth = { type: 'basic', email: 'you@example.com', apiToken: 'YOUR_API_TOKEN' } as const;

const serviceDesk = createServiceDeskClient({ host: 'https://your-domain.atlassian.net', auth });
const [workspace] = (await serviceDesk.assets.getAssetsWorkspaces()).values ?? [];

const assets = createAssetsClient({ workspaceId: workspace.workspaceId, auth });

const object = await assets.objects.loadObject({ id: '42' });
```

The workspace ID of each site stays the same. `serviceDesk.assets.getAssetsWorkspaces()` returns this ID.
Get the ID one time. Store it as `workspaceId` in the Assets client configuration.

**Jira Service Management Premium** is necessary for Assets Cloud. If the site has no Premium license, the API returns an empty workspace list.

### Authentication

The Assets client uses the same authentication methods as the other Cloud clients.

- **API token or personal access token.** The client sends requests to `https://api.atlassian.com`.
- **OAuth 2.0 (3LO).** Do not set `host`. The client gets the cloud ID and sends requests through `https://api.atlassian.com/ex/jira/{cloudId}`.
  Assets uses `cmdb` scopes. Examples include `read:cmdb-object:jira`, `write:cmdb-object:jira`, and `read:cmdb-schema:jira`.
  The endpoint documentation gives the scopes that are necessary for each operation.

```typescript
const assets = createAssetsClient({
  workspaceId,
  auth: { type: 'oauth2', clientId, clientSecret, accessToken, refreshToken, expiresAt },
});
```

If you have the cloud ID, you can set the gateway URL as `host`.
For example, a Connect or Forge app can supply this ID.

```typescript
const assets = createAssetsClient({
  workspaceId,
  host: `https://api.atlassian.com/ex/jira/${cloudId}`,
  auth: { type: 'bearer', token },
});
```

## Assets on Data Center

The Assets Data Center API uses the host of your instance.
Use the same client for the Data Center factories.

```typescript
import { createClient } from 'jira.js/core';
import { createAssetsServerClient, createServiceDeskServerClient } from 'jira.js';

const client = createClient({
  host: 'https://jira.your-company.com',
  auth: { type: 'bearer', token: 'YOUR_PERSONAL_ACCESS_TOKEN' },
});

const assets = createAssetsServerClient(client);
const serviceDesk = createServiceDeskServerClient(client);

const schemas = await assets.objectSchemas.findSchemas();
const objects = await assets.aql.findObjects({ qlQuery: 'objectType = "Laptop"' });
```

A shared client uses one set of credentials. With OAuth 2.0, that client refreshes the token for the two APIs.

The client uses the Jira Service Management Data Center 11.3 specification.
Jira Service Management includes Assets on every licensed Service Management instance.

### Specification corrections {#what-the-specification-gets-wrong}

Atlassian generates the Data Center specification from Java annotations.
The library types use the response and request formats that the live tests show.

- 10 endpoints return arrays. The specification shows a single item for each endpoint.
- `getArchivedObjects` returns a page. The specification does not give its format.
- `archiveObjectsByKeys` accepts an array of keys. The specification gives a string and uses a parameter name for IDs.
- The attribute fields `value`, `displayValue`, and `searchValue` contain strings. The specification shows objects.
- Attachment lists contain a date in `created`. An upload returns `{ seconds, nanos }` in this field and has a different response type.
- The API gives the object schema ID as a string. It accepts an integer for this ID in write requests.

The live test suite tests all 58 Data Center endpoints against a Data Center instance.

## Working with objects

Each object has an object type. Each schema contains one or more object types.
The attributes of an object give the values for its object type attributes.

```typescript
const type = await assets.objectTypes.createObjectType({
  name: 'Laptop',
  objectSchemaId: schema.id,
  iconId: icon.id,
});

const [nameAttribute] = await assets.objectTypes.findObjectTypeAttributes({ id: String(type.id) });

const object = await assets.objects.createObject({
  objectTypeId: type.id,
  attributes: [
    { objectTypeAttributeId: nameAttribute.id, objectAttributeValues: [{ value: 'MacBook Pro' }] },
  ],
});
```

Assets returns `400` if a schema, object type, or object name contains `=`, `;`, `:`, `?`, `.`, or `"`.
The response identifies these as reserved characters.
Use a different key for each schema on the instance. Assets uses the schema key to make each object key.

## Searching with AQL

```typescript
const page = await assets.objects.findObjectsByAql({
  qlQuery: 'objectType = "Laptop" AND Owner = currentUser()',
});

const total = await assets.objects.countObjectsByAql({ qlQuery: 'objectType = "Laptop"' });
```

On Data Center, use `assets.aql.findObjects({ qlQuery })` for the same search.
For the navigator list, use `assets.objects.findObject` with an object type and a schema.

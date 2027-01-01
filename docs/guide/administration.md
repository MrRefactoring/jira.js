# Organization administration

These APIs operate at the organization level. These APIs manage directories, accounts, groups, access, and audit records.

| | Factory | Operations | Resources |
|---|---|---|---|
| `jira.js/admin` | `createAdminClient` | 65 | Organizations, directories, users, groups, domains, policies, events, workspaces, units, meters |
| `jira.js/userManagement` | `createUserManagementClient` | 10 | Managed account profile, email, API tokens, and status |
| `jira.js/userProvisioning` | `createUserProvisioningClient` | 24 | SCIM users and groups from an identity provider |

## Credentials {#the-credential}

Use a bearer token for each API. The configuration types accept only bearer tokens.
The APIs return `401` for a site API token or OAuth 2.0 (3LO) token. Users grant 3LO scopes at the site level.

For `admin` and `userManagement`, use an **organization API key**.
Get this key from **Settings** in [admin.atlassian.com](https://admin.atlassian.com).
For `userProvisioning`, use the **directory API key** from the SCIM directory configuration.

For `userManagement`, get an organization API key without scopes.
In tests with a scoped key, the API returned `403` for all `userManagement` operations.
The error identifies `manage:org`, a scope that the key configuration does not include.
The `admin` API accepts scoped keys.

```typescript
import { createAdminClient } from 'jira.js';

const admin = createAdminClient({ auth: { type: 'bearer', token: process.env.ATLASSIAN_ORG_API_KEY! } });

const orgs = await admin.orgs.getOrgs();
```

The default host for these APIs is `https://api.atlassian.com`. Set `host` if you use a proxy.

## The organization API

An `orgId` identifies an organization. An organization can contain more than 1 site.
`getOrgs` returns the organizations that the key can access.
To get the `orgId` for a site, use `getTenantContext` with its client.

```typescript
import { createClient, getTenantContext } from 'jira.js/core';

const { orgId } = await getTenantContext(createClient({ host, auth }));
```

User and group operations apply to a directory.
To select all directories that the key can manage, set `directoryId` to `-` in operations that accept this value.

```typescript
const users = await admin.users.searchDirectoryUsers({ orgId, directoryId: '-', limit: 50 });

await admin.groups.addUserToGroup({ orgId, directoryId, groupId, accountId });
```

`grantUserAccess` and `revokeUserAccess` control access to a product.
`assignOrganizationRole` and `revokeOrganizationRole` control roles at the organization level.
The organization administrator role is an example. Atlassian uses the term "roles" for the two types of access.

### Groups

Use `groups.updateGroup` to change a group's name or description.
The operation changes only the fields in the request.

### Units

Use `units.getUnits` to get a list of units in an organization.
Use `units.getUnit` to get a unit by ID.
Use `units.updateUnit` to change its name or description.

`units.createUnit` starts an asynchronous job. The response contains a job ID in `data.jobId` and a status link in `links.status`.
Use `units.getUnitJobStatus` to get the status of the job.

### Audit events

Atlassian deprecated `events.getEventById`. From December 21, 2026, the endpoint returns an error.
Use `events.getEvents` or `events.pollEvents`. These operations return the same event fields.

## Managed accounts {#managing-one-account}

`createUserManagementClient` operates on a single managed account.
A managed account has an email domain that the organization controls.
Use `accountId` to identify the account.

```typescript
const users = createUserManagementClient({ auth });

await users.profile.updateProfile({ accountId, nickname: 'Sam' });
await users.lifecycle.deactivateUser({ accountId });
```

Use `getManagementPermissions` to identify the changes that you can make.
Permissions are different for accounts that the organization manages and for domains that it controls.

`deleteAccount` starts a grace period. During this period, `cancelAccountDeletion` cancels the deletion.
After this period, deletion is permanent.

## Provisioning from an identity provider

`createUserProvisioningClient` uses SCIM 2.0 to access a directory from an identity provider.
For example, Okta, Entra ID, and OneLogin use this API.
You can also use the API to examine or correct directory records.

```typescript
const scim = createUserProvisioningClient({ auth: { type: 'bearer', token: directoryApiKey } });

const page = await scim.users.getUsers({ directoryId, filter: 'userName eq "sam@example.com"' });
```

Get the directory API key from the SCIM configuration in the identity provider settings.

`replaceUser` sends a `PUT` request with the full resource. This operation removes fields that the request does not contain.
`patchUser` sends a `PATCH` request with a list of changes. Use `patchUser` to change part of the resource.

The 4 operations in `scimLinks` are outside the SCIM protocol.
They read or remove the link between an Atlassian account and its provisioning record.
Use them to correct duplicate records or links to the incorrect directory.

## Atlassian Guard {#what-this-does-not-cover}

Atlassian Guard is necessary for a SCIM directory. Without it, `userProvisioning` operations return `403` or `404`.

### Organization meter permissions

[Scoped organization keys](https://developer.atlassian.com/changelog/#CHANGE-3697) use `read:meters:admin`, `write:meters:admin` or `delete:meters:admin` for reading, setting or deleting limits. Unscoped keys continue to work. Check each row of the `207` response from [`meters.deleteAccountMeterLimits`](https://developer.atlassian.com/changelog/#CHANGE-3698). One request accepts up to 50 accounts.

## Workspace audit events

Migrate Jira `auditRecords.getAuditRecords` before [May 31, 2027](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3711). After that date the same endpoint, credentials, parameters and response shape use a compatibility layer. IDs can be nonsequential, filtering and default time ranges can change, and large requests may time out or require asynchronous processing. Atlassian has announced no removal date.

[Workspace Events](https://developer.atlassian.com/cloud/admin/audit-log/rest/intro/) requires workspace administration permission and an eligible plan. Use a separate `createAuditLogClient` with a user API token or OAuth. Jira OAuth requires `manage:jira-configuration` or both `read:audit-log:jira` and `read:user:jira`. The SDK uses `https://api.atlassian.com/audit-log/v1`. Pass the raw workspace ARI so the SDK can encode it once.

```typescript
import { createAuditLogClient } from 'jira.js/auditLog';

const audit = createAuditLogClient({ auth: { type: 'basic', email, apiToken } });
const workspaceId = 'ari:cloud:jira::site/' + cloudId;
const actions = await audit.eventActions.getEventActions({ workspaceId });
const action = actions.data[0]?.id;
if (action) {
  for await (const event of audit.events.getWorkspaceEvents({ workspaceId, action: [action], limit: 50 })) {
    console.log(event.id, event.attributes.time, event.attributes.action);
  }
}
```

Use `eventQueries.createWorkspaceEventQuery({ workspaceId, filters: { from, to } })` for exports. Supply both time bounds together, as epoch milliseconds or ISO timestamps. Save `data.id` as `queryId`. Use `listWorkspaceEventQueries` to recover queries, `getWorkspaceEventQuery` to inspect `data.attributes.status` and `cancelWorkspaceEventQuery` to stop a running query. Pass `{ workspaceId, queryId }` to the individual query methods.

Call `getWorkspaceEventQueryResults` after completion. A pending `202` with no body resolves to `undefined`. A completed page contains `data` and `links`. For each next page pass `new URL(page.links.next).searchParams.get('cursor')` when the link exists and contains a cursor. The SDK exposes the response body. Use a custom `fetch` to inspect `Retry-After` if polling pending results. Retrieve completed results before they expire (`410`).

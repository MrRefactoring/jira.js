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

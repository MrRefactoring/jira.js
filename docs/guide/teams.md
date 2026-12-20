# Teams

Atlassian Teams are groups of people that can use more than one product.
A team belongs to an organization.
`createTeamsClient` gives access to 15 [Teams REST API](https://developer.atlassian.com/platform/teams/rest/v1/) operations for teams, members, and external directory links.

```typescript
import { createClient, getTenantContext } from 'jira.js/core';
import { createTeamsClient } from 'jira.js';

const host = 'https://your-domain.atlassian.net';
const auth = { type: 'basic', email: 'you@example.com', apiToken: 'YOUR_API_TOKEN' } as const;

const { orgId, cloudId } = await getTenantContext(createClient({ host, auth }));
const teams = createTeamsClient({ host, auth });

const page = await teams.teams.queryTeams({ orgId, siteId: cloudId });
```

## Authentication

Use an API token or a bearer token.
Forge and OAuth 2.0 apps have no access to Teams resources.
The configuration type prevents the use of OAuth 2.0.

## The organization ID

14 operations use the `orgId` parameter. One client can send requests for all organizations that an account can manage.

The ID of an organization stays the same.
Use [`getTenantContext`](./tenant-context) to get the ID from a site.
You can also find the ID in the administration URL `admin.atlassian.com/o/{orgId}`.
Store the ID in your configuration.

## The site ID

`siteId` is necessary for `queryTeams` and `createTeam`. It is the cloud ID of the site.
[`getTenantContext`](./tenant-context) returns it as `cloudId`.
The Atlassian specification gives `siteId` as optional. Atlassian deprecated requests without it.

By default, an organization associates teams with sites. For such organizations, the API returns `400 SITE_ID_REQUIRED_FOR_TEAM_API` if the request has no `siteId`.
The SDK makes this parameter mandatory at compile time.

`getTeam` and `fetchMembers` can accept requests without `siteId`.
Atlassian recommends a correct `siteId` for these requests during the introduction of Units.

## Teams

```typescript
const team = await teams.teams.createTeam({
  orgId,
  siteId: cloudId,
  displayName: 'Platform',
  description: 'Owns the shared services.',
  teamType: 'MEMBER_INVITE',
});

await teams.teams.updateTeam({ orgId, teamId: team.teamId, description: 'Owns the shared services and the gateway.' });
await teams.teams.getTeam({ orgId, siteId: cloudId, teamId: team.teamId });
```

The `teamType` parameter controls membership.

| Value | Membership |
|---|---|
| `OPEN` | All people in the organization |
| `MEMBER_INVITE` | People with invitations |
| `EXTERNAL` | Members from an external directory |
| `ORG_ADMIN_MANAGED` | Administrator controls changes |

The archive and unarchive operations accept more than one team ID.

```typescript
await teams.teams.archiveTeams({ orgId, teamIds: [team.teamId] });
await teams.teams.unarchiveTeams({ orgId, teamIds: [team.teamId] });
```

If `deleteTeam` succeeds, the response has no body. The API keeps the team ID and returns `410` when you read the deleted team.
Use `restoreTeam` to restore the team.

`queryTeams` uses a cursor for pagination.

```typescript
let cursor: string | null | undefined;

do {
  const page = await teams.teams.queryTeams({ orgId, siteId: cloudId, size: 100, cursor: cursor ?? undefined });

  for (const team of page.entities) console.log(team.displayName);

  cursor = page.cursor;
} while (cursor);
```

## Members

`fetchMembers` sends pagination parameters in a `POST` request body.

```typescript
const members = await teams.teamMembers.fetchMembers({ orgId, siteId: cloudId, teamId, first: 50 });

for (const member of members.results) console.log(member.accountId);

const more = members.pageInfo.hasNextPage;
```

The add and remove operations accept more than one member. The response can report a failure for each member.
Read `errors` in the response. Also handle errors that the method throws.

```typescript
const result = await teams.teamMembers.addMembers({
  orgId,
  teamId,
  members: [{ accountId: '5b6d7f20e6dba529eefdbad9' }],
});
```

## External teams

Use `externalTeams` to link an Atlassian team to a group from an external directory.

```typescript
await teams.externalTeams.createExternalLinkedTeam({
  orgId,
  description: 'Mirrored from the corporate directory.',
  externalReference: { id: 'group-42', source: 'ATLASSIAN_GROUP' },
});
```

The team gets its name from the source. The request has no `displayName` field.
`linkTeamToExternalSource` adds a link to a team. `unlinkTeamsFromExternalSource` removes links for one or more teams.

The API returns `null` in `externalReference` for a team with no link.
The SDK accepts `null` in all 3 schemas that contain the field.
The Atlassian specification gives only an object type for this field in 2 of the schemas.

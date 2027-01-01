# Authentication

Configure authentication in the `auth` field of the client configuration. The field has a discriminated union type. Use the `type` field to select the authentication method. Each method has different fields.

| Method | Use | `auth.type` |
| --- | --- | --- |
| Email + API token | Scripts, server applications, and personal automation | `'basic'` |
| Bearer token | Applications that get and manage an access token | `'bearer'` |
| OAuth 2.0 (3LO) | Applications that use the Jira permissions of a user | `'oauth2'` |

Self-hosted Jira uses a personal access token, a username and password, or the OAuth 2.0 provider for that instance. Refer to [Jira Data Center](./data-center.md).

::: warning JWT support for Atlassian Connect
Version 6.0 removed JWT support for Atlassian Connect. Version 6.x has no other Connect authentication method that uses a shared secret. If you authenticate Connect installations with a shared secret, use `jira.js@5`. Refer to [Migrating to 6.0](https://github.com/MrRefactoring/jira.js/blob/master/MIGRATION.md).
:::

## Email and API token {#email-api-token}

From [March 1, 2027](https://developer.atlassian.com/changelog/#CHANGE-3551), Atlassian revokes personal API tokens after 90 days without a successful API call. Service account tokens and OAuth tokens are exempt.

Generate an API token at [id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens).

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

## Bearer token

If your application supplies an access token, the client sends the same token in each request.

```typescript
const jira = createCloudClient({
  host: 'https://your-domain.atlassian.net',
  auth: { type: 'bearer', token: accessToken },
});
```

In this mode, the client does not refresh the token. When the token expires, the client returns `AuthError` for subsequent requests. For automatic refresh, use OAuth 2.0.

## OAuth 2.0 (3LO)

Supply the application credentials and a refresh token. The client refreshes the access token before it expires. If a request returns `401`, the client refreshes the token again and retries the request one time. The client gets the cloud ID and sends requests through the Atlassian API gateway. Refer to the [OAuth 2.0 guide](./oauth2-authentication).

```typescript
const jira = createCloudClient({
  auth: {
    type: 'oauth2',
    clientId: process.env.CLIENT_ID!,
    clientSecret: process.env.CLIENT_SECRET!,
    refreshToken: storedRefreshToken,
    onTokenRefresh: ({ refreshToken }) => tokenStore.save(refreshToken),
  },
});
```

The client ignores `host` for 3LO. It sends requests to `https://api.atlassian.com/ex/jira/{cloudId}`. The Jira site domain does not accept 3LO tokens.

**Save the new refresh token after each refresh.** Atlassian invalidates the previous token. If the process starts again with the previous token, the client returns an authentication error.

## Change credentials while the client runs {#rotating-credentials-at-runtime}

When the server returns `401`, the client calls `getAuthOn401`. This function supplies new credentials while the process continues to run.

```typescript
const jira = createCloudClient({
  host,
  auth,
  getAuthOn401: async () => ({ type: 'basic', email, apiToken: await vault.currentToken() }),
});
```

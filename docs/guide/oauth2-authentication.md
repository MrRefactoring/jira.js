# OAuth 2.0 (3LO) authentication

`jira.js` uses the Atlassian **OAuth 2.0 (3LO)** authorization code flow. It has stateless functions for the browser consent flow. The client refreshes the access token, uses the new refresh token, and gets the `cloudId` for the Atlassian API gateway.

This page gives the procedure for Jira Cloud. A self-hosted Jira instance has an authorization server for that instance. It does not use `cloudId` or `auth.atlassian.com`. Refer to [Jira Data Center](./data-center#oauth-2-0) for that procedure.

::: warning Credentials in browsers
Do not give a browser the `clientSecret` or a refresh token. Use only the `{ accessToken }` mode in a browser. This mode cannot refresh the token. The access token is a user credential.
:::

The repository contains an example in [`playground/oauth2/`](https://github.com/MrRefactoring/jira.js/tree/master/playground/oauth2). Set `clientId` in the example. Set `clientSecret` in the example. Run `npm start`. The example starts the browser consent flow and prints the Jira response.

## Authentication methods {#when-to-use-which-auth-method}

| Method | Identity | Location | Use |
| --- | --- | --- | --- |
| Basic (email + API token) | User | Server | Scripts and personal automation |
| **OAuth 2.0 (3LO)** | **User** | **Server (refresh) or browser (static token)** | Applications that use the Jira permissions of one or more users |
| JWT (Connect) | Application | Server only | Existing Atlassian Connect app installations with `jira.js@5` |

## Authorization code flow {#how-it-works}

1. Use `generateAuthorizationUrl` to get the authorization URL with the `offline_access` scope.
2. Redirect the user to this URL. Atlassian redirects the user to your callback URL with a single-use `code`.
3. Use `exchangeAuthorizationCode` to exchange the code for tokens. The function returns `accessToken`, `refreshToken`, and `expiresIn`.
4. Make a `jira.js` client with the tokens and the application credentials.

If the access token expires in one minute or less, the client refreshes it before the next request. If a request returns `401`, the client refreshes the token again and retries the request one time. Atlassian gives the client a new refresh token and invalidates the previous token. The client gives the new token to `onTokenRefresh`. Use the callback to save the token.

The client gets the `cloudId` from `accessible-resources`. It sends requests to `https://api.atlassian.com/ex/jira/{cloudId}`. The Jira site domain `your-domain.atlassian.net` does not accept 3LO tokens.

## Prerequisites

- An OAuth 2.0 (3LO) app in the [developer console](https://developer.atlassian.com/console/myapps/)
- Node.js ≥ 22 and `jira.js` ≥ 6.0.0
- A server endpoint for the OAuth callback

---

## Step 1 — Make the OAuth 2.0 (3LO) app {#step-1-—-create-the-oauth-2-0-3lo-app}

Use the [developer console](https://developer.atlassian.com/console/myapps/) for this procedure.

1. Click **Create**.
2. Select **OAuth 2.0 integration**.
3. Enter a name for the app.
4. Select an **Access type**. **Resource-level** gives the token access to the site that the user selects. **Account-level** gives the token access to all sites in the account.
5. Accept the developer terms.
6. Click **Create**.
7. In **Permissions**, add the **Jira API**.
8. Click **Configure**.
9. On the **Classic scopes** tab, click **Edit Scopes**.
10. Select the applicable scopes. Examples are `read:jira-user`, `read:jira-work`, and `write:jira-work`.
11. Save the scopes. Step 2 adds the `offline_access` scope to the authorization URL.
12. In **Authorization**, set the **Callback URL** to the URL of your server endpoint. An example is `https://app.example.com/oauth/callback`.
13. In **Settings**, copy the **Client ID**.
14. In **Settings**, copy the **Secret**.

> For a **Resource-level** app, the consent screen shows **Choose a site**. The user selects a site to enable **Accept**. The token gives access to that site only. The `getAccessibleResources` function returns that site for automatic `cloudId` selection.

## Step 2 — Redirect the user to the consent screen {#step-2-—-redirect-the-user-to-consent}

Set a random value for `state` in the authorization URL. Include `offline_access` to get a refresh token. Redirect the user to the authorization URL. In the callback, compare the received `state` with the stored value to prevent CSRF.

```ts
import express from 'express';
import { generateAuthorizationUrl } from 'jira.js';

const app = express();

app.get('/oauth/login', (req, res) => {
  const state = crypto.randomUUID();
  // persist `state` against the user session to verify it on callback

  const url = generateAuthorizationUrl({
    clientId: process.env.OAUTH_CLIENT_ID!,
    scopes: ['read:jira-work', 'write:jira-work', 'offline_access'],
    redirectUri: 'https://app.example.com/oauth/callback',
    state,
  });

  res.redirect(url);
});
```

## Step 3 — Store the tokens in the callback {#step-3-—-handle-the-callback-and-store-the-tokens}

In the callback, use `exchangeAuthorizationCode` to get the tokens. Store the tokens with the user ID.

```ts
import { exchangeAuthorizationCode } from 'jira.js';

app.get('/oauth/callback', async (req, res) => {
  const { code, state } = req.query as { code: string; state: string };
  // verify `state` matches the one you stored, then:

  const tokens = await exchangeAuthorizationCode({
    clientId: process.env.OAUTH_CLIENT_ID!,
    clientSecret: process.env.OAUTH_CLIENT_SECRET!,
    code,
    redirectUri: 'https://app.example.com/oauth/callback',
  });

  await saveTokens(req.user.id, {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken, // present because we requested offline_access
    expiresAt: Date.now() + tokens.expiresIn * 1000,
  });

  res.redirect('/');
});
```

## Step 4 — Make the client with automatic refresh {#step-4-—-create-the-client-with-auto-refresh-auto-cloudid}

Supply the stored tokens and the application credentials. The client ignores `host`. If you do not supply `cloudId`, the client gets it from `accessible-resources`. To select one site for a user with access to many sites, supply `siteUrl` or `cloudId`. The client calls `onTokenRefresh` after each refresh. Save the new token values in that callback.

```ts
import { createCloudClient } from 'jira.js';

const stored = await loadTokens(userId);

const jira = createCloudClient({
  // no `host`: cloudId is resolved via accessible-resources; or set `siteUrl`/`cloudId` below
  auth: {
    type: 'oauth2',
    accessToken: stored.accessToken,
    refreshToken: stored.refreshToken,
    clientId: process.env.OAUTH_CLIENT_ID!,
    clientSecret: process.env.OAUTH_CLIENT_SECRET!,
    expiresAt: stored.expiresAt, // epoch ms; lets the client refresh proactively
    // siteUrl: 'https://your-domain.atlassian.net', // optional: disambiguate the site
    // cloudId: 'xxxxxxxx-....',                      // optional: skip the accessible-resources lookup
    onTokenRefresh: async ({ accessToken, refreshToken, expiresAt }) => {
      // CRITICAL: persist the rotated tokens; the previous refresh token is now invalid
      await saveTokens(userId, { accessToken, refreshToken, expiresAt });
    },
  },
});
```

If you use more than one Jira Cloud site API, make one shared client with `createClient` from `jira.js/core`. Supply the shared client to each factory. Then the factories use the same token state. If two clients use the same refresh token, a refresh by one client invalidates the token for the other client.

## Step 5 — Make requests

```ts
const me = await jira.myself.getCurrentUser();
console.log(me.displayName); // a 200 means OAuth 2.0 works
```

The client sends each request to `https://api.atlassian.com/ex/jira/{cloudId}` with a bearer token. If necessary, the client refreshes the token before the request.

## Refresh token rotation {#rotating-refresh-tokens-must-read}

Atlassian returns a new refresh token on each refresh and invalidates the previous token.

The client supplies the new token to `onTokenRefresh`. **Save the new token.** If the process starts again with the previous token, the client returns an authentication error.

A refresh token expires after 90 days without use. Each use starts a new 90-day period. Atlassian accepts the previous refresh token for 10 minutes after a refresh to let concurrent requests complete.

The client uses one network request for concurrent refresh operations. This changes the refresh token one time.

## Get the cloud ID {#finding-the-cloudid-yourself-optional}

Use `getAccessibleResources` to get the cloud ID. If necessary, save the cloud ID for subsequent requests.

```ts
import { getAccessibleResources } from 'jira.js';

const resources = await getAccessibleResources(accessToken);
// resources[].id is the cloudId; match resources[].url to your site
```

## Refresh tokens with a function {#refreshing-tokens-manually-optional}

The client can refresh tokens without a call to this function. To refresh tokens in a background job, use `refreshOAuth2Token`. Save the new `refreshToken`.

```ts
import { refreshOAuth2Token } from 'jira.js';

const next = await refreshOAuth2Token({
  clientId: process.env.OAUTH_CLIENT_ID!,
  clientSecret: process.env.OAUTH_CLIENT_SECRET!,
  refreshToken: stored.refreshToken,
});
await saveTokens(userId, {
  accessToken: next.accessToken,
  refreshToken: next.refreshToken,
  expiresAt: Date.now() + next.expiresIn * 1000,
});
```

## Troubleshooting

- **No `refreshToken` in the response.** The authorization URL did not have the `offline_access` scope. Add the scope. Start the consent flow again.
- **401 after a refresh.** The client secret is incorrect, the grant is invalid, or the token store has the previous refresh token. Start the consent flow again.
- **`Multiple accessible resources found`.** The token gives access to more than one site. Supply `siteUrl` or `cloudId`.
- **401 for `your-domain.atlassian.net`.** Send 3LO requests through the Atlassian API gateway. To select a site, set `cloudId` or `siteUrl`.
- **`invalid_grant` during refresh.** The refresh token expired after 90 days without use, or the client used a previous refresh token. Start the consent flow again.

## Security checklist

- Do not give a browser the `clientSecret` or refresh tokens.
- Do not commit these credentials to source control.
- In `onTokenRefresh`, save the new tokens in one atomic write. The last write sets the token values.
- Encrypt the tokens in storage.
- Use a different storage key for each user.
- Validate the `state` parameter in the callback.

## Reference links

| Topic | Link |
| --- | --- |
| OAuth 2.0 (3LO) apps | [OAuth 2.0 (3LO) apps](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/) |
| Developer console | [developer.atlassian.com/console/myapps](https://developer.atlassian.com/console/myapps/) |
| Scopes | [OAuth 2.0 scopes](https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3lo-and-forge-apps/) |
| Accessible resources / cloudId | [Get accessible resources](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/#3-1-get-the-cloudid-for-your-jira-site) |

## Restrict the consent screen

Pass `selectedIds: [cloudId]` to `generateAuthorizationUrl` when the site is already known. The [Cloud authorization URL](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/) accepts site IDs, organization IDs and workspace ARIs. The SDK sends one query parameter per entry. Supply 1–50 individual IDs of at most 128 characters each. Omit the option to display all eligible sites. An empty array, blank ID or comma inside an entry raises an error so the user cannot accidentally get an unrestricted list.

Only accessible matches appear. No matches produce an error screen. This filter grants no additional permissions and does not select the runtime `cloudId`. Data Center uses a different authorization flow. Treat access tokens as opaque. Use [token introspection](https://developer.atlassian.com/cloud/oauth/getting-started/token-introspection/) if you need a complete list of granted scopes.

## Jira Cloud app scopes from July 1, 2027

[CHANGE-3742](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3742) supersedes the earlier guidance for these operations. Each row requires either scope. Configure the app and obtain approval before enforcement. Scopes alone do not change which apps are eligible to call an endpoint.

| Operation | Method and path | Classic | Granular |
| --- | --- | --- | --- |
| `putForgeAppProperty` | `PUT /rest/forge/1/app/properties/{propertyKey}` | `write:jira-work` | `write:app-data:jira` |
| `deleteForgeAppProperty` | `DELETE /rest/forge/1/app/properties/{propertyKey}` | `write:jira-work` | `write:app-data:jira` |
| `updateMultipleCustomFieldValues` | `POST /rest/api/3/app/field/value` | `write:jira-work` | `write:app-data:jira` |
| `updateCustomFieldValue` | `PUT /rest/api/3/app/field/{fieldIdOrKey}/value` | `write:jira-work` | `write:app-data:jira` |
| `getPrecomputations` | `GET /rest/api/3/jql/function/computation` | `read:jira-work` | `read:app-data:jira` |
| `getPrecomputationsByID` | `POST /rest/api/3/jql/function/computation/search` | `read:jira-work` | `read:app-data:jira` |
| `updatePrecomputations` | `POST /rest/api/3/jql/function/computation` | `write:jira-work` | `write:app-data:jira` |
| `deleteUiModification` | `DELETE /rest/api/3/uiModifications/{uiModificationId}` | `write:jira-work` | `write:app-data:jira` |

Authenticate `jiraExpressions.evaluateExpression` before [June 7, 2027](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3612). Anonymous calls to `POST /rest/api/2/expression/evaluate` and its v3 counterpart will return `401`.

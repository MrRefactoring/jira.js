# Error Handling

Each client method returns a promise. If Jira sends an error status or the request fails before it reaches Jira, the promise rejects with a `jira.js` error.

```typescript
import { isNotFoundError } from 'jira.js';

try {
  const issue = await jira.issues.getIssue({ issueIdOrKey: 'TEST-1' });
} catch (error) {
  if (isNotFoundError(error)) return null;
  throw error;
}
```

## Error types {#the-error-types}

| Error | Condition | Other fields |
| --- | --- | --- |
| `ApiError` | HTTP response with a status other than `2xx`. Base class for the HTTP errors below. | `status`, `statusText`, `body` |
| `AuthError` | `401` when credentials are missing, expired, or incorrect | |
| `ScopeError` | `401` when the token does not have the necessary scope | |
| `ForbiddenError` | `403` when the credentials are valid but do not give access | |
| `NotFoundError` | `404` | |
| `RateLimitError` | `429` | `retryAfterMs` |
| `ServerError` | `5xx` | |
| `NetworkError` | Network failure, for example a DNS, TLS, or socket error | `code` |
| `OAuthError` | Error in the OAuth 2.0 token flow | |
| `ConfigError` | Error in the client configuration | |
| `SchemaMismatchError` | Status in the `2xx` range with a body that does not agree with the schema | `report` |

The `body` field contains the Jira error payload. This payload usually contains `{ errorMessages, errors }`.

```typescript
import { isApiError } from 'jira.js';

try {
  await jira.issues.createIssue({ fields });
} catch (error) {
  if (isApiError(error)) {
    console.error(error.status, error.body);
  }
}
```

## Error predicates {#use-the-predicates-not-instanceof}

Use the predicates to find the error type. The predicates are as follows.

- `isApiError`
- `isAuthError`
- `isForbiddenError`
- `isNotFoundError`
- `isRateLimitError`
- `isServerError`
- `isNetworkError`
- `isOAuthError`
- `isConfigError`
- `isSchemaMismatchError`
- `isScopeError`

The predicates read a shared symbol. The error classes also use the shared symbol for `instanceof` through `Symbol.hasInstance`. The predicates work with code splitting, class name minification, and multiple copies of the package in one `node_modules` directory.

Predicates for a base class also accept errors of a subclass. For example, `isApiError` returns `true` for a `NotFoundError`.

## Rate limits

The client changes the value of the `Retry-After` header to milliseconds. It puts the value in `RateLimitError.retryAfterMs`.

```typescript
import { isRateLimitError } from 'jira.js';

try {
  await jira.issueSearch.searchIssuesPost({ jql });
} catch (error) {
  if (isRateLimitError(error) && error.retryAfterMs) {
    await new Promise(resolve => setTimeout(resolve, error.retryAfterMs));
  }
}
```

## Retries for temporary failures {#retrying-transient-failures}

By default, the client sends an error immediately after a transport failure. To enable retries for temporary transport failures, set `retry`.

```typescript
const jira = createCloudClient({
  host,
  auth,
  retry: { maxAttempts: 3, initialDelayMs: 500, backoffFactor: 2 },
});
```

The client retries temporary network failures and responses with status `502`, `503`, or `504` if you set `retry`. These retry settings do not apply to other `5xx` statuses or to `4xx` statuses. After a `429`, use the `Retry-After` value to get the delay.

## OAuth 2.0 and status 401 {#oauth-2-0-and-401s}

With OAuth 2.0, the client refreshes the access token before it expires. After a `401`, the client refreshes the token and retries the request one time. If the next response also has status `401`, the client returns an error.

If the token refresh fails, the client returns `OAuthError`. Use `isReauthorizationRequired(error)` to find if the user must give consent again. Refer to the [OAuth 2.0 guide](./oauth2-authentication).

## Schema mismatches {#responses-that-arrive-but-do-not-fit}

By default, if a `2xx` response body does not agree with the schema, the client gives a warning. It returns the body without validation. Refer to [Response Validation](./response-validation).

## Cloud write and request limits

- [Jira and Jira Service Management](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3691) can return `413` for oversized writes. Previously unbounded fields such as plain text, URLs, sprint goals and SLA strings have a 25 MB limit from December 14, 2026. The 500 MB total per issue excludes attachments and applies from December 22. Individual rich text entries retain their 1 MB limit. Inspect `error.status` and `error.body` and reduce the data before retrying. The request size alone cannot tell you the stored issue size.
- From January 11, 2027, all apps share a budget of [1,000 searchable entity properties per issue](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3700). Jira rejects a write that would exceed it and keeps existing properties. Listing keys cannot tell you which properties are indexed across apps. Consolidate keys or remove your unused properties. Unindexed properties, the 32 KB value limit and the Forge limit of 30 searchable properties per app are unchanged. Atlassian does not specify a dedicated HTTP status for this limit.
- For [customer requests](https://developer.atlassian.com/cloud/jira/service-desk/changelog/#CHANGE-3696), use `request.getCustomerRequests({ serviceDeskIds: ['1', '2'] })` or a comma-separated string. Jira rejects more than 100 IDs, non-integer IDs, combining this with `serviceDeskId`, or using `requestTypeId` without exactly one desk (`400`). Inaccessible desks are skipped. If none is accessible, Jira returns `404`.
- When group deletion returns `429`, respect `Retry-After`. See [Delete group](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-groups/#api-rest-api-3-group-delete).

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

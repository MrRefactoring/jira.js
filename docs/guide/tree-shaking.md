# Tree-Shaking & Bundle Optimization

The package has `"sideEffects": false` and contains one module for each source file. Thus, a bundler can remove modules that your code does not import. This can decrease the size of browser and Forge bundles.

## Factory imports {#the-cost-of-a-factory}

The `createCloudClient` factory uses all the endpoints for the Jira Cloud platform API. If you use the factory, the bundler includes all these endpoints. If you use a small number of endpoints, import the necessary flat functions.

```typescript
import { createClient } from 'jira.js/core';
import { getIssue, createIssue } from 'jira.js/cloud';

const client = createClient({
  host: 'https://your-domain.atlassian.net',
  auth: { type: 'basic', email, apiToken },
});

const issue = await getIssue(client, { issueIdOrKey: 'TEST-1' });
```

The first argument of each flat function is a client. This is the same client that a factory uses. You can use a factory in server code and flat functions where bundle size is important.

## Subpaths

| Import | Contents |
| --- | --- |
| `jira.js` | 11 factories, the error types, the error predicates, and the OAuth helper functions |
| `jira.js/core` | `createClient`, transport, errors, OAuth, and multipart helper functions |
| `jira.js/cloud` | Platform API functions and response types |
| `jira.js/cloud/models` | Platform API response types only |
| `jira.js/cloud/parameters` | Platform API request parameter types |
| `jira.js/agile` | Agile API functions and response types |
| `jira.js/agile/models` | Agile API response types only |
| `jira.js/agile/parameters` | Agile API request parameter types |
| `jira.js/serviceDesk` | Service Management functions and response types |
| `jira.js/serviceDesk/models` | Service Management response types only |
| `jira.js/serviceDesk/parameters` | Service Management request parameter types |
| `jira.js/server` | Data Center functions and response types |
| `jira.js/server/models` | Data Center response types only |
| `jira.js/server/parameters` | Data Center request parameter types |
| `jira.js/serviceDeskServer` | Service Management Data Center functions and response types |
| `jira.js/serviceDeskServer/models` | Service Management Data Center response types only |
| `jira.js/serviceDeskServer/parameters` | Service Management Data Center request parameter types |
| `jira.js/assetsServer` | Assets Data Center functions and response types |
| `jira.js/assetsServer/models` | Assets Data Center response types only |
| `jira.js/assetsServer/parameters` | Assets Data Center request parameter types |
| `jira.js/assets` | Assets Cloud functions and response types |
| `jira.js/assets/models` | Assets Cloud response types only |
| `jira.js/assets/parameters` | Assets Cloud request parameter types |
| `jira.js/teams` | Teams functions and response types |
| `jira.js/teams/models` | Teams response types only |
| `jira.js/teams/parameters` | Teams request parameter types |
| `jira.js/admin` | Organization API functions and response types |
| `jira.js/admin/models` | Organization API response types only |
| `jira.js/admin/parameters` | Organization API request parameter types |
| `jira.js/userManagement` | User management functions and response types |
| `jira.js/userManagement/models` | User management response types only |
| `jira.js/userManagement/parameters` | User management request parameter types |
| `jira.js/userProvisioning` | SCIM provisioning functions and response types |
| `jira.js/userProvisioning/models` | SCIM provisioning response types only |
| `jira.js/userProvisioning/parameters` | SCIM provisioning request parameter types |
| `jira.js/webhooks` | Jira webhook events, payloads, headers, and signature validation |
| `jira.js/browser` | Prebuilt browser bundle |

API subpaths contain functions and response types. A type-only import has no effect at runtime. Each API subpath has a different subpath for request parameter types because a parameter and a model can have the same name.

```typescript
import type { Issue } from 'jira.js/cloud';
import type { GetIssue } from 'jira.js/cloud/parameters';
```

Some identifiers occur in more than one API. For example, 85 Data Center models have the same names as different Jira Cloud models. The package root does not include these 11 sets of API functions. Import functions from the subpath for the applicable API.

For subpath imports, use a resolver that can read `exports`. Use one of these `moduleResolution` options.

- `moduleResolution: "bundler"`
- `"node16"`
- `"nodenext"`

The `"node"` resolver cannot use these subpaths or load packages that use only ESM.

## Schemas and bundle size {#what-actually-shrinks}

Most of the package size comes from response schemas. Each endpoint function uses a Zod schema for its response type. An import of a flat function adds only its schema and the models that the schema references. The bundle size decreases as you remove API function imports.

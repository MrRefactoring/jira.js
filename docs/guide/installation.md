# Installation

`jira.js` uses only ESM and contains TypeScript declarations. It runs in Node.js 22 or a higher version and in browsers.

If you use TypeScript, use version 5.7 or a higher version. In version 5.7, `ArrayBufferView` became a generic type. A lower TypeScript version reports an error for this declaration unless you enable `skipLibCheck`.

::: warning Changes in version 6.0
`npm install jira.js` installs version 6.x. Version 6.0 is a rewrite with breaking changes. Before you upgrade, read [Migrating to 6.0](https://github.com/MrRefactoring/jira.js/blob/master/MIGRATION.md). The guide tells you when to use `jira.js@5`.
:::

## Package managers

```bash
# npm
npm install jira.js

# yarn
yarn add jira.js

# pnpm
pnpm add jira.js
```

## API stability

Patch releases preserve the public API. Incompatible changes to authentication, transport and error handling require a major release.

A minor release can affect existing code in the following cases.

- **Experimental APIs.** Atlassian can change or withdraw them without notice. The SDK follows these changes without a deprecation period. A method can gain or lose the `@experimental` tag when Atlassian changes its status.
- **Changes to stable endpoints by Atlassian.** If the service has already changed its contract or stopped serving an endpoint, a minor release can reflect that change. A deprecation notice alone does not remove a published method. Look for `@deprecated` and the suggested replacement.
- **Response type corrections.** A real response from the affected endpoint must confirm the mismatch. The changelog identifies the affected type and explains how to update your code. For example, Jira Data Center can return `fields: null` for a minimal issue. Use `issue.fields?.summary` to handle both missing and null fields.

When a parameter accepts more input types, existing calls still work. If your code reads that parameter, check its type first. For example, use `jql.stringify(params.jql)` to read JQL as text. Other incompatible SDK changes require a major release.

Check the [changelog](https://github.com/MrRefactoring/jira.js/blob/master/CHANGELOG.md) before upgrading. To review each minor release before adopting it, use a dependency range such as `~6.5.0`. Pinning the package cannot prevent changes to the remote service.

Experimental methods use the same client as stable methods. For example, to search for agent sessions on a work item, call the following method with a Cloud client.

```ts
const result = await cloud.agents.searchAgentSessions({
  workItems: [{ issueIdOrKey: 'TEAM-42', limit: 5 }],
});
```

Look for `@experimental` on individual parameters and types as well. A stable method can have an experimental parameter. Models shared with stable operations keep their stable status.

The Jira Service Management Cloud client sends `X-ExperimentalApi: opt-in` when you call an experimental method. Your site may still need early access or additional permissions.

## Import the package {#importing}

```typescript
import { createCloudClient } from 'jira.js';
```

The package has no CommonJS build. Thus, `require('jira.js')` throws an error. From a CommonJS module, use a dynamic import with `await import('jira.js')`.

The package has these subpaths for flat functions and types.

- `jira.js/cloud`
- `jira.js/agile`
- `jira.js/serviceDesk`
- `jira.js/server`
- `jira.js/serviceDeskServer`
- `jira.js/assetsServer`
- `jira.js/core`

Refer to [Tree-Shaking](./tree-shaking) for the subpaths of the parameter and response types.

## Requirements

| | |
| --- | --- |
| Node.js | ≥ 22 |
| Modules | ESM only |
| Runtime dependencies | `zod` |

## Use the package in a browser {#browser-usage}

All modules can run in browsers with ESM. The `jira.js/browser` subpath gives you a prebuilt bundle.

Browsers usually block direct Jira requests from web pages because of CORS. Users can see web app credentials in the browser developer tools. Use the bundle in a browser extension, a Forge app, or a web app with a proxy. Do not put an API token in a web app.

## Source files {#going-to-the-source}

The package contains the TypeScript source files in `src/`. The “go to definition” command opens the source file for a symbol from its declaration in a `.d.ts` file. The source file includes the JSDoc and, for a response type, the schema.

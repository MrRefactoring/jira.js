# Contributing

Thank you for wanting to help. One thing is worth knowing before you open an editor, because it decides where a patch
belongs.

## Most of `src/` is generated

These directories are machine-written from Atlassian's OpenAPI documents and are overwritten wholesale on the next
regeneration:

```
src/cloud/**            src/serviceDeskServer/**   src/admin/**
src/agile/**            src/assets/**              src/userManagement/**
src/serviceDesk/**      src/assetsServer/**        src/userProvisioning/**
src/server/**           src/teams/**
src/core/**             src/auditLog/**
```

A surface directory is generated *whole*, not just its `api`, `models` and `parameters`. Its `index.ts` and its
`create*Client.ts` come out of the generator too — `createIndexFile.ts` and `createClientFactoryCode.ts` write them —
so those are as overwritten as the rest.

A change made there disappears. It is nobody's fault that this is not obvious — the files carry no banner, and there is
no build step in this repository that would produce them.

The generator lives in [`MrRefactoring/apis-code-gen`](https://github.com/MrRefactoring/apis-code-gen). A fix to a
generated file belongs there, in one of three places:

- **`packages/base/core/**`** — the transport, authentication, errors and schema handling. Shared with `confluence.js`
  and `trello.js`, so a change here reaches every client.
- **`packages/base/src/creators/**`** — the emitters that turn a specification into TypeScript. Change these when the
  *shape* of every generated function is wrong.
- **`packages/jira/src/{config.ts,patches/}`** — where Atlassian's documents are corrected. Most fixes land here:
  a response typed as one object that arrives as a list, an endpoint that does not take JSON, a body the document
  declares under a wildcard media type. Each patch is a small, tested transform over the document.

If you are not sure which, open an issue describing what the API actually returns — a request and its real response is
worth more than a guess at the cause, and it is what a patch gets written from.

## What is hand-written here

Everything else: `src/index.ts`, `src/webhooks/` — which describes what Jira posts to you rather than what you
can call, so no specification produces it — `tests/`, `scripts/`, `tools/`, `docs/` and the files in the
repository root. Pull requests against those are ordinary pull requests.

## Running things

```bash
pnpm install
pnpm build            # tsc + the browser bundle
pnpm typecheck        # sources and tests
pnpm lint
pnpm test             # unit tests; no network
pnpm check:consumers  # packs the tarball and consumes it from a clean project
pnpm check:browser    # static browser-safety scan of dist/
```

Run `pnpm lint:fix` for automatic fixes across the repository. Use braces for every branch and loop. Leave a blank
line before an `if`, loop, `switch` or `try` that follows another statement in the same block. Keep `else`, `catch`
and `finally` on the line with the preceding closing brace. The first statement needs no leading blank line.

After syncing generated files, run `pnpm code:formatting` and `pnpm exec prettier --check src`. The SDK also has
type-aware ESLint checks. The generator applies the control flow rules after it writes Jira-specific extensions,
including the internal pagination runtime and picker methods.

After a build, `pnpm check:consumers` compares the packed SDK with the published version pinned in `scripts/lib/checkCompatibility.ts`. It checks public exports, top-level model and parameter schema fields, and client method arguments and results. The TypeScript checks run with the minimum supported compiler and the build compiler.

Before each release, set `baseline` to the previous stable version and remove exceptions that no longer apply. Review new failures against the [API stability policy](docs/guide/installation.md#api-stability). Record the affected calls and migration steps in the changelog. For a response type correction, include evidence from a real response in the pull request. Only add an exception for the affected input, result or field. The comparison does not verify HTTP behavior or every nested schema constraint.

The live suites talk to a real Jira site and need credentials in a repo-root `.env` (`JIRA_BASE_URL`, `JIRA_EMAIL`,
`JIRA_API_TOKEN`). They are not required for a pull request; CI runs them nightly. The Data Center suites bring their
own instance up in Docker: Jira Data Center with `pnpm jira-dc:up`, then `pnpm coverage:server`; Service Management
and Assets with `pnpm jsm-dc:up`, then `pnpm coverage:jsm`, whose Service Desk half needs a Service Management
timebomb licence in `docker/jsm-dc/timebomb-license.txt`.

For a separate Jira Data Center rig, set `COMPOSE_PROJECT_NAME` to a unique name and `JIRA_DC_PORT` to a free port.
Set `JIRA_SERVER_BASE_URL` to the matching URL for both startup and live checks. The default port remains 8080.

For a separate Service Management rig, set `COMPOSE_PROJECT_NAME` to a unique name. On a shared Docker host,
`JSM_DC_MAXIMUM_MEMORY` overrides its maximum JVM heap; the default is `3072m`.
The Service Management rig defaults to 11.3.12, matching the vendored API document. Startup enables basic
authentication on the test instance when its default policy blocks the API credentials.

## Reporting a bug

The useful report names the endpoint, shows the call, and shows what came back. In 6.x an error carries the response
body as `error.body`, and a schema mismatch carries `error.report` — both are worth pasting. Neither contains anything
the API did not already send you, but read them before pasting.

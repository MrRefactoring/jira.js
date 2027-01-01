import { retryDelay } from './retryDelay.js';
import { parseRetryAfter } from './errors/fromResponse.js';
import { PRODUCT } from './productInfo.js';
import type { core as zodCore } from 'zod';
import { bodyToFetchBody, requiresDuplex, shouldSetJsonContentType } from './bodyToFetchBody.js';
import type { Auth, ClientConfig, SendRequestOptions } from './schemas/index.js';
import type { Client } from './interfaces/index.js';
import type { OAuth2Manager } from './oauth/index.js';
import {
  AuthError,
  createApiError,
  isNetworkError,
  SchemaMismatchError,
  toNetworkError,
  TRANSIENT_HTTP_STATUSES,
} from './errors/index.js';
import { BlobSchema, BufferSchema } from './formData/index.js';
import { isSchemaAuditEnabled, recordSchemaDrift } from './schemaAudit.js';
import { describeIssues, reportSchemaMismatch } from './schemaMismatch.js';
import type { SchemaMismatchReport } from './schemaMismatch.js';
import { buildUrlWithSearchParams } from './serializeSearchParams.js';
import { clientConfigSchema } from './schemas/index.js';
import { ATLASSIAN_GATEWAY } from './atlassianGateway.js';
import { createOAuth2Manager } from './oauth/index.js';
import { createServerOAuth2Manager } from './oauthServer/index.js';

/**
 * Whether a response body is JSON, by its media type.
 *
 * `application/json` is the common case, but not the only one: SCIM answers `application/scim+json`, and any `+json`
 * suffix means the same thing.
 */
function isJsonMediaType(contentType: string): boolean {
  return /^[^;]*[/+]json\b/i.test(contentType);
}

/**
 * Whether this 401 means "missing scope" rather than "stale token".
 *
 * Reads a clone, so the body stays available for the error that gets thrown later.
 */
async function isScopeMismatchResponse(response: Response): Promise<boolean> {
  try {
    return /scope does not match/i.test(await response.clone().text());
  } catch {
    return false;
  }
}

/** What an undocumented value looks like, in the vocabulary a schema would use to describe it. */
function describeValue(value: unknown): string {
  if (value === null) {
    return 'null';
  }

  if (Array.isArray(value)) {
    const elements = new Set(value.slice(0, 10).map(element => describeValue(element)));

    return elements.size === 0 ? 'unknown[]' : `${[...elements].sort().join(' | ')}[]`;
  }

  return typeof value;
}

/**
 * The value the API sent where the schema listed a set, as text for the report.
 *
 * Audit-only, like everything else on this path, and the value is the whole finding: an enum that grew is repaired by
 * adding the value it grew by, which a type name does not carry. Anything that is not a string is described rather than
 * quoted — a set of numbers or booleans is rare enough that naming its shape is answer enough.
 */
function describeValueAtPath(body: unknown, path: readonly PropertyKey[]): string {
  let target = body;

  for (const segment of path) {
    if (target === null || typeof target !== 'object') {
      return 'nothing';
    }

    target = (target as Record<PropertyKey, unknown>)[segment];
  }

  return typeof target === 'string' ? target : describeValue(target);
}

/**
 * Reads the undocumented values, then removes them so the response can be parsed a second time.
 *
 * Audit-only, and it reports the types because the point of the audit is to write the missing field into the schema —
 * which cannot be done from a list of names. Guessing `contributorIds` is an array of strings from its name alone is
 * how a schema ends up wrong in a new way.
 *
 * `path` is a zod issue path, so every segment is an object key or an array index, and anything no longer there is
 * simply skipped — the walk describes a body that was just parsed, not an arbitrary structure.
 */
function takeKeyTypes(
  body: unknown,
  path: readonly PropertyKey[],
  keys: readonly PropertyKey[],
): Record<string, string> {
  let target = body;

  for (const segment of path) {
    if (target === null || typeof target !== 'object') {
      return {};
    }

    target = (target as Record<PropertyKey, unknown>)[segment];
  }

  if (target === null || typeof target !== 'object') {
    return {};
  }

  const types: Record<string, string> = {};

  for (const key of keys) {
    types[String(key)] = describeValue((target as Record<PropertyKey, unknown>)[key]);
    delete (target as Record<PropertyKey, unknown>)[key];
  }

  return types;
}

type DriftFinding =
  | { kind: 'keys'; path: PropertyKey[]; keys: PropertyKey[] }
  | { kind: 'value'; path: PropertyKey[]; documented: string[] };

/**
 * Reads a validation failure as pure schema drift, or decides it is not.
 *
 * Audit-only. Returns the gaps when _every_ complaint is one, and `undefined` the moment anything else appears — a
 * missing field or a changed type is real breakage, and the audit must not quietly absorb it.
 *
 * Two kinds count. An undocumented key is a field the specification never described. A value outside a documented set
 * is the same gap one level down: the field is described, its list of values is not complete. Both are the vendor's
 * documentation falling behind the vendor's API, and reporting either as breakage sends the reader after a fault in the
 * wrong codebase.
 *
 * Unions need the recursion. Zod reports each branch it tried, and branches that failed for their own reasons are
 * simply the wrong branch; what identifies the right one is a branch whose only complaint is undocumented keys. Without
 * this, every union-typed response throws instead of being recorded, and the drift inside it accumulates unseen behind
 * a report that looks complete.
 *
 * Inside a union, a value outside a documented set does _not_ count. That is how zod says "wrong branch" — every
 * discriminated branch rejects the value that identifies its siblings — so counting it there would name the first
 * branch tried as a grown enum and stop the search before the branch that actually matched.
 */
function readDrift(
  issues: readonly zodCore.$ZodIssue[],
  base: PropertyKey[] = [],
  inUnion = false,
): DriftFinding[] | undefined {
  const findings: DriftFinding[] = [];

  for (const issue of issues) {
    const path = [...base, ...issue.path];

    if (issue.code === 'unrecognized_keys') {
      findings.push({ kind: 'keys', path, keys: [...issue.keys] });
      continue;
    }

    if (issue.code === 'invalid_value' && !inUnion) {
      findings.push({ kind: 'value', path, documented: issue.values.map(value => String(value)) });
      continue;
    }

    if (issue.code === 'invalid_union') {
      const branch = issue.errors
        .map(branchIssues => readDrift(branchIssues, path, true))
        .find(result => result !== undefined);

      if (branch === undefined) {
        return undefined;
      }

      findings.push(...branch);
      continue;
    }

    return undefined;
  }

  return findings;
}

/** A `Client` is anything with `sendRequest`; a `ClientConfig` never has one. */
function isClient(value: ClientConfig | Client): value is Client {
  return typeof (value as Client).sendRequest === 'function';
}

/**
 * The `X-Seraph-LoginReason` values that mean the credentials were presented and refused.
 *
 * `AUTHORISATION_FAILED` is deliberately absent: it means the user is who they claim and merely lacks a permission,
 * which the status already says and which `ForbiddenError` already describes. `OUT` is absent for the same kind of
 * reason — a Data Center instance behind SSO sets it on responses that are perfectly legitimate.
 */
const SERAPH_LOGIN_FAILURES = new Set(['AUTHENTICATED_FAILED', 'AUTHENTICATION_DENIED']);

/**
 * Whether the credentials were refused, whatever status the response carries.
 *
 * An endpoint that permits anonymous access answers `200` with an anonymous-scope body when the API token is expired or
 * wrong — an empty list where the caller expected their own data — and says so nowhere but this header. Measured
 * against a live Cloud site, the header rides on `200`, `400` and `401` alike; measured against Data Center, on `403`
 * as well. A genuine permission denial is outside the set either way: Cloud sends no header at all, Data Center sends
 * `OK`.
 */
function credentialsRejected(response: Response, hasAuth: boolean): boolean {
  return hasAuth && SERAPH_LOGIN_FAILURES.has(response.headers.get('x-seraph-loginreason') ?? '');
}

/**
 * The headers that were actually given.
 *
 * An optional header parameter the caller left out reaches here as `undefined`. Dropping it before the merge does two
 * things: it keeps the literal text `undefined` off the wire, and it stops an omitted parameter from shadowing a header
 * the client itself was configured with.
 */
function definedHeaders(headers: Record<string, string | undefined> | undefined): Record<string, string> {
  const defined: Record<string, string> = {};

  for (const [name, value] of Object.entries(headers ?? {})) {
    if (value !== undefined) {
      defined[name] = value;
    }
  }

  return defined;
}

/**
 * `setTimeout` as a promise the signal can cut short.
 *
 * Without this an abort would still wait out the whole back-off before anyone noticed it.
 */
function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);

      return;
    }

    const onAbort = () => {
      clearTimeout(timer);
      reject(signal!.reason);
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/** The response body as text and, where it parses, as JSON — the pair every error built here carries. */
async function readBody(response: Response): Promise<{ text: string; detail: unknown }> {
  const text = await response.text();

  try {
    return { text, detail: JSON.parse(text) };
  } catch {
    return { text, detail: text };
  }
}

/**
 * Base64 for the Basic auth header, the same way in every runtime.
 *
 * `btoa` alone mangles anything outside Latin-1, so the string is encoded to UTF-8 bytes first — a credential may well
 * hold non-ASCII. Verified byte-identical to `Buffer.from(…).toString('base64')`.
 */
function base64Encode(value: string): string {
  const bytes = new TextEncoder().encode(value);

  let binary = '';

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
}

function createManagerFor(
  auth: Auth | undefined,
  host: string | undefined,
  customFetch: ClientConfig['fetch'],
): OAuth2Manager | undefined {
  if (auth?.type === 'oauth2') {
    return createOAuth2Manager({ ...auth, fetch: customFetch });
  }

  if (auth?.type === 'oauth2Server') {
    return createServerOAuth2Manager({ ...auth, host: host!, fetch: customFetch });
  }

  return undefined;
}

function contentTypeHeader(
  contentType: string | undefined,
  body: unknown,
  rawBody: unknown,
  method: string | undefined,
): Record<string, string> {
  if (contentType !== undefined) {
    return body instanceof URLSearchParams ? {} : { 'Content-Type': contentType };
  }

  if (shouldSetJsonContentType(rawBody, method)) {
    return { 'Content-Type': 'application/json' };
  }

  return {};
}

async function getAuthHeaders(auth: Auth): Promise<Record<string, string>> {
  if (auth.type === 'oauth2' || auth.type === 'oauth2Server') {
    return auth.accessToken ? { Authorization: `Bearer ${auth.accessToken}` } : {};
  }

  if (auth.type === 'basic') {
    const encoded =
      'email' in auth
        ? base64Encode(`${auth.email}:${auth.apiToken}`)
        : base64Encode(`${auth.username}:${auth.password}`);

    return { Authorization: `Basic ${encoded}` };
  }

  if ('getToken' in auth) {
    const token = await auth.getToken();

    return { Authorization: `Bearer ${token}` };
  }

  return { Authorization: `Bearer ${auth.token}` };
}

/**
 * Creates a low-level API client.
 *
 * The client carries only transport, auth and retry policy — it knows nothing about any one API version, so a single
 * instance drives every surface the package exposes, and with it a single set of credentials.
 *
 * Prefer the surface factories the package exports unless you want the flat functions and a smaller bundle.
 *
 * @public
 */
export function createClient(config: ClientConfig | Client): Client {
  if (isClient(config)) {
    return config;
  }

  clientConfigSchema.parse(config);

  const {
    host,
    auth,
    headers: configHeaders = {},
    getAuthOn401,
    retry,
    onSchemaMismatch = PRODUCT.onSchemaMismatch,
    fetch: customFetch,
  } = config;
  const retryMaxAttempts = Math.max(1, retry?.maxAttempts ?? 1);
  const retryInitialDelayMs = retry?.initialDelayMs ?? 500;
  const retryBackoffFactor = retry?.backoffFactor ?? 2;

  const oauth2Manager = createManagerFor(auth, host, customFetch);

  async function prepare<T>(requestConfig: SendRequestOptions<T>) {
    const path = requestConfig.url.startsWith('/') ? requestConfig.url : `/${requestConfig.url}`;
    const globalAudit = auth?.type === 'oauth2' && path.startsWith('/audit-log/v1/');
    let effectiveHost = host;

    if (oauth2Manager && globalAudit) {
      effectiveHost = ATLASSIAN_GATEWAY;
    } else if (oauth2Manager) {
      effectiveHost = await oauth2Manager.getBaseUrl();
    }

    const normalizedHost = effectiveHost?.endsWith('/') ? effectiveHost.slice(0, -1) : effectiveHost;
    const url = normalizedHost ? normalizedHost + path : requestConfig.url;
    const fullUrl = buildUrlWithSearchParams(url, requestConfig.searchParams);

    const rawBody = requestConfig.body;
    const requestContentType = requestConfig.contentType;
    const body = rawBody === undefined || rawBody === null ? undefined : bodyToFetchBody(rawBody, requestContentType);

    const doRequest = async (authHeaders: Record<string, string>): Promise<Response> => {
      const headers: Record<string, string> = {
        Accept: 'application/json',
        ...contentTypeHeader(requestContentType, body, rawBody, requestConfig.method),
        ...authHeaders,
        ...configHeaders,
        ...definedHeaders(requestConfig.headers),
      };

      const init: RequestInit & { duplex?: 'half' } = {
        method: requestConfig.method,
        headers: Object.keys(headers).length > 0 ? headers : undefined,
        body: body as BodyInit,
        signal: requestConfig.signal,
      };

      if (requiresDuplex(rawBody)) {
        init.duplex = 'half';
      }

      return customFetch ? customFetch(fullUrl, init) : fetch(fullUrl, init);
    };

    const currentAuthHeaders = async (): Promise<Record<string, string>> => {
      if (oauth2Manager) {
        return { Authorization: await oauth2Manager.getAuthorizationHeader() };
      }

      return auth ? getAuthHeaders(auth) : {};
    };

    return { fullUrl, doRequest, currentAuthHeaders };
  }

  async function execute<T>(requestConfig: SendRequestOptions<T>) {
    const { fullUrl, doRequest, currentAuthHeaders } = await prepare(requestConfig);
    let derivedAuthHeaders = await currentAuthHeaders();
    let response: Response;
    let delayMs = retryInitialDelayMs;
    let networkAttempt = 0;
    let reauthenticated = false;

    async function refreshCredentials(response: Response) {
      const unauthenticated = response.status === 401 || credentialsRejected(response, auth !== undefined);

      if (!unauthenticated || (await isScopeMismatchResponse(response))) {
        return;
      }

      if (oauth2Manager?.canRefresh()) {
        await oauth2Manager.forceRefresh();

        return currentAuthHeaders();
      }

      if (getAuthOn401) {
        return getAuthHeaders(await getAuthOn401());
      }
    }

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- intentional retry loop
    while (true) {
      try {
        response = await doRequest(derivedAuthHeaders);
      } catch (err) {
        if (requestConfig.signal?.aborted) {
          throw err;
        }

        const networkError = isNetworkError(err) ? err : toNetworkError(err, fullUrl);

        if (networkAttempt + 1 < retryMaxAttempts && networkError.transient) {
          networkAttempt += 1;
          await sleep(delayMs, requestConfig.signal);
          delayMs = Math.round(delayMs * retryBackoffFactor);
          continue;
        }

        throw networkError;
      }

      if (!reauthenticated) {
        const fresh = await refreshCredentials(response);

        if (fresh) {
          reauthenticated = true;
          derivedAuthHeaders = fresh;
          continue;
        }
      }

      if (TRANSIENT_HTTP_STATUSES.has(response.status) && networkAttempt + 1 < retryMaxAttempts) {
        networkAttempt += 1;
        await sleep(delayMs, requestConfig.signal);
        delayMs = Math.round(delayMs * retryBackoffFactor);
        continue;
      }

      break;
    }

    return response;
  }
  async function checkResponse(response: Response) {
    if (credentialsRejected(response, auth !== undefined)) {
      const reason = response.headers.get('x-seraph-loginreason');
      const challenge = response.headers.get('x-authentication-denied-reason');
      const { text, detail } = await readBody(response);
      const advice = challenge
        ? 'The credentials may well be correct: Jira is refusing the sign-in until a challenge is answered ' +
          `(${challenge}).`
        : 'The API token or password may be expired, revoked or mistyped.';
      const anonymously = response.ok ? ' and answered as an anonymous user' : '';

      throw new AuthError(
        `Request failed: Jira rejected the credentials (x-seraph-loginreason: ${reason})${anonymously}. ` +
          `${advice}${text ? ` - ${text}` : ''}`,
        response.statusText,
        detail,
        { status: response.status },
      );
    }

    if (!response.ok) {
      const { text, detail } = await readBody(response);

      throw createApiError(
        `Request failed: ${response.status} ${response.statusText}${text ? ` - ${text}` : ''}`,
        response.status,
        response.statusText,
        detail,
        response.headers,
      );
    }
  }

  async function parseBody<T>(requestConfig: SendRequestOptions<T>, response: Response, isJson: boolean) {
    let data: unknown;

    if (requestConfig.responseParser) {
      data = await requestConfig.responseParser(response);
    } else if (isJson) {
      const text = await response.text();

      try {
        data = JSON.parse(text);
      } catch (e) {
        if (e instanceof SyntaxError) {
          data = text || undefined;
        } else {
          throw e;
        }
      }
    } else {
      const text = await response.text();

      data = text || undefined;
    }

    if (requestConfig.useLinkHeader) {
      applyLink(response, data);
    }

    return data;
  }

  function applyLink(response: Response, data: unknown) {
    if (data && typeof data === 'object') {
      const next = response.headers.get('link')?.match(/<([^>]+)>\s*;\s*rel="?next"?(?:[,;\s]|$)/i)?.[1];
      const page = data as { _links?: { next?: string } };

      if (next && !page._links?.next) {
        page._links = { ...page._links, next };
      }
    }
  }

  function validate<T>(requestConfig: SendRequestOptions<T>, data: unknown): T {
    if (requestConfig.schema && data !== undefined) {
      const parsed = requestConfig.schema.safeParse(data);

      if (!parsed.success) {
        const endpoint = `${requestConfig.method ?? 'GET'} ${requestConfig.url}`;

        const drift = isSchemaAuditEnabled() ? readDrift(parsed.error.issues) : undefined;

        if (drift) {
          for (const finding of drift) {
            if (finding.kind === 'keys') {
              recordSchemaDrift({
                kind: 'keys',
                endpoint,
                path: finding.path.join('.'),
                keys: finding.keys.map(key => String(key)),
                types: takeKeyTypes(data, finding.path, finding.keys),
              });
              continue;
            }

            recordSchemaDrift({
              kind: 'value',
              endpoint,
              path: finding.path.join('.'),
              value: describeValueAtPath(data, finding.path),
              documented: finding.documented,
            });
          }

          const cleaned = requestConfig.schema.safeParse(data);

          return cleaned.success ? (cleaned.data as T) : (data as T);
        }

        const report: SchemaMismatchReport = { endpoint, issues: describeIssues(parsed.error.issues, data) };
        const behavior = isSchemaAuditEnabled() ? 'throw' : onSchemaMismatch;

        if (reportSchemaMismatch(behavior, report)) {
          throw new SchemaMismatchError(`Response did not match the schema for ${endpoint}`, report, {
            cause: parsed.error,
            body: PRODUCT.preserveSchemaMismatchBody ? JSON.stringify(data) : undefined,
          });
        }

        return data as T;
      }

      return parsed.data as T;
    }

    return data as T;
  }

  function rememberDelay(data: unknown, response: Response) {
    if (data && typeof data === 'object' && response.headers.has('retry-after')) {
      const delay = parseRetryAfter(response.headers.get('retry-after'));

      if (delay !== undefined) {
        retryDelay.set(data, delay);
      }
    }
  }

  return {
    host,

    async sendRequest<T>(requestConfig: SendRequestOptions<T>): Promise<T> {
      const response = await execute(requestConfig);
      await checkResponse(response);
      const contentType = response.headers.get('content-type');

      if (response.status === 204) {
        return undefined as T;
      }

      if ((requestConfig.schema as unknown) === BufferSchema) {
        return BufferSchema.parse(new Uint8Array(await response.arrayBuffer())) as T;
      }

      if ((requestConfig.schema as unknown) === BlobSchema) {
        return BlobSchema.parse(await response.blob()) as T;
      }

      const isJson = contentType !== null && isJsonMediaType(contentType);

      if (contentType && !isJson && !requestConfig.responseParser) {
        if (requestConfig.schema) {
          throw new SchemaMismatchError(
            `Expected a JSON response to validate against the schema, got ${contentType}`,
            {
              endpoint: `${requestConfig.method ?? 'GET'} ${requestConfig.url}`,
              issues: [{ path: '', expected: 'application/json', received: contentType || 'no content type' }],
            },
            { body: PRODUCT.preserveSchemaMismatchBody ? await response.text() : undefined },
          );
        }

        return undefined as T;
      }

      const result = validate(requestConfig, await parseBody(requestConfig, response, isJson));
      rememberDelay(result, response);

      return result;
    },
  };
}

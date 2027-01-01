import type { AccessibleResource, OAuth2TokenResponse } from './types.js';
import type { FetchLike } from '../schemas/clientConfig.js';
import { OAuthError } from '../errors/index.js';

const AUTHORIZE_URL = 'https://auth.atlassian.com/authorize';
const TOKEN_URL = 'https://auth.atlassian.com/oauth/token';
const ACCESSIBLE_RESOURCES_URL = 'https://api.atlassian.com/oauth/token/accessible-resources';
const DEFAULT_AUDIENCE = 'api.atlassian.com';
const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };

interface RawTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  scope: string;
  token_type: string;
}

function mapTokenResponse(data: RawTokenResponse): OAuth2TokenResponse {
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresIn: data.expires_in,
    scope: data.scope,
    tokenType: data.token_type,
  };
}

/** `fetch` does not reject on a non-2xx status, so the status is checked here and turned into an `OAuthError`. */
async function requestJson<T>(url: string, init: RequestInit, fetchImpl?: FetchLike): Promise<T> {
  let response: Response;

  try {
    response = await (fetchImpl ? fetchImpl(url, init) : fetch(url, init));
  } catch (err) {
    throw new OAuthError(`Request to ${url} failed before a response arrived`, { cause: err });
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    let body: unknown;

    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }

    throw new OAuthError(
      `Request to ${url} failed with status ${response.status} ${response.statusText}${text ? `: ${text}` : ''}`,
      { status: response.status, body },
    );
  }

  return response.json() as Promise<T>;
}

/**
 * Build the URL to send the user to so they can grant access.
 *
 * `state` is yours to generate and to verify when the callback comes back — it is what stops CSRF on the redirect.
 *
 * @public
 */
export function generateAuthorizationUrl(params: {
  clientId: string;
  scopes: string[];
  redirectUri: string;
  state: string;
  prompt?: string;
  audience?: string;
  selectedIds?: readonly string[];
}): string {
  const query = new URLSearchParams({
    audience: params.audience ?? DEFAULT_AUDIENCE,
    client_id: params.clientId,
    scope: params.scopes.join(' '),
    redirect_uri: params.redirectUri,
    state: params.state,
    response_type: 'code',
    prompt: params.prompt ?? 'consent',
  });

  const ids = params.selectedIds;

  if (ids !== undefined) {
    if (!Array.isArray(ids) || ids.length < 1 || ids.length > 50) {
      throw new RangeError('selectedIds must contain between 1 and 50 IDs');
    }

    for (const id of ids) {
      if (typeof id !== 'string' || !id.trim() || id.includes(',') || id.length > 128) {
        throw new TypeError('Each selectedIds entry must be a single nonblank ID of at most 128 characters');
      }
      query.append('selectedIds', id);
    }
  }

  return `${AUTHORIZE_URL}?${query.toString()}`;
}

/**
 * Exchange the authorization `code` from the redirect callback for tokens.
 *
 * @public
 */
export async function exchangeAuthorizationCode(params: {
  clientId: string;
  clientSecret: string;
  code: string;
  redirectUri: string;
  /** The `fetch` to reach Atlassian by. Defaults to the global one. */
  fetch?: FetchLike;
}): Promise<OAuth2TokenResponse> {
  const data = await requestJson<RawTokenResponse>(
    TOKEN_URL,
    {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify({
        grant_type: 'authorization_code',
        client_id: params.clientId,
        client_secret: params.clientSecret,
        code: params.code,
        redirect_uri: params.redirectUri,
      }),
    },
    params.fetch,
  );

  return mapTokenResponse(data);
}

/**
 * Refresh an access token.
 *
 * Atlassian rotates the refresh token on every call: persist the one you get back and drop the old one, or the next
 * refresh fails.
 *
 * @public
 */
export async function refreshOAuth2Token(params: {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  /** The `fetch` to reach Atlassian by. Defaults to the global one. */
  fetch?: FetchLike;
}): Promise<OAuth2TokenResponse> {
  const data = await requestJson<RawTokenResponse>(
    TOKEN_URL,
    {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify({
        grant_type: 'refresh_token',
        client_id: params.clientId,
        client_secret: params.clientSecret,
        refresh_token: params.refreshToken,
      }),
    },
    params.fetch,
  );

  return mapTokenResponse(data);
}

/**
 * List the sites this access token can reach. The `id` of an entry is its cloud id.
 *
 * @public
 */
export async function getAccessibleResources(
  accessToken: string,
  fetchImpl?: FetchLike,
): Promise<AccessibleResource[]> {
  return requestJson<AccessibleResource[]>(
    ACCESSIBLE_RESOURCES_URL,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
    },
    fetchImpl,
  );
}

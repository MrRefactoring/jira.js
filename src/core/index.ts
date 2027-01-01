export {
  ApiError,
  AuthError,
  ForbiddenError,
  NotFoundError,
  RateLimitError,
  ScopeError,
  ServerError,
  NetworkError,
  OAuthError,
  ConfigError,
  SchemaMismatchError,
  isApiError,
  isAuthError,
  isForbiddenError,
  isNotFoundError,
  isRateLimitError,
  isServerError,
  isNetworkError,
  isOAuthError,
  isConfigError,
  isSchemaMismatchError,
  isReauthorizationRequired,
  isScopeError,
  type ErrorKind,
  type ApiErrorOptions,
  type AuthErrorOptions,
  type RateLimitErrorOptions,
  type OAuthErrorOptions,
} from './errors/index.js';

export { apiObject, type ApiObjectConfig } from './apiObject.js';

export { ATLASSIAN_GATEWAY } from './atlassianGateway.js';

export { openEnum } from './openEnum.js';

export { createClient } from './createClient.js';

export { getTenantContext, type TenantContext } from './tenantContext.js';

export type { Client } from './interfaces/index.js';

export {
  httpMethodSchema,
  clientConfigSchema,
  authSchema,
  authBasicSchema,
  authBasicPasswordSchema,
  authBearerSchema,
  authOAuth2Schema,
  authOAuth2ServerSchema,
  sendRequestOptionsSchema,
  type HttpMethod,
  type ClientConfig,
  type CommonClientConfig,
  type ParsedClientConfig,
  type FetchLike,
  type RequestOptions,
  type Auth,
  type AuthBasic,
  type AuthBasicPassword,
  type AuthBearer,
  type AuthOAuth2,
  type AuthOAuth2Server,
  type SendRequestOptions,
} from './schemas/index.js';

export {
  generateAuthorizationUrl,
  exchangeAuthorizationCode,
  refreshOAuth2Token,
  getAccessibleResources,
  parseCallbackUrl,
  createOAuth2Manager,
} from './oauth/index.js';

export {
  generateServerAuthorizationUrl,
  exchangeServerAuthorizationCode,
  refreshServerOAuth2Token,
  createServerOAuth2Manager,
} from './oauthServer/index.js';

export type { ServerOAuth2Scope, ServerOAuth2ManagerOptions } from './oauthServer/index.js';

export type {
  CallbackParams,
  ParseCallbackUrlOptions,
  OAuth2Manager,
  OAuth2ManagerOptions,
  OAuth2TokenResponse,
  AccessibleResource,
  TokenRefreshEvent,
  OnTokenRefresh,
} from './oauth/index.js';

export { BlobSchema, BufferSchema, createMultipartRequestBody, toFormDataFile, mimeTypeFor } from './formData/index.js';
export { parseAvatarUploadResponse } from './avatarUploadResponse.js';

export type { AttachmentContent, AttachmentInput, Buffer, MultipartRequestBody } from './formData/index.js';

export { paginate, type PaginationOptions } from './paginate.js';

export { withRetry } from './withRetry.js';

export type { RetryOptions } from './withRetry.js';

export { resetSchemaMismatchReporting } from './schemaMismatch.js';

export type { SchemaMismatchBehavior, SchemaMismatchIssue, SchemaMismatchReport } from './schemaMismatch.js';

export { PaginationError, type PaginatedResponse } from './iterableRequest.js';

export { jql, JqlInputSchema } from './jql.js';
export type {
  JqlQuery,
  JqlBuilder,
  JqlOrderedQuery,
  JqlClause,
  JqlStandardField,
  JqlField,
  JqlFunction,
  JqlExpression,
  JqlObject,
  JqlValue,
  JqlLiteral,
  JqlCondition,
  JqlOrder,
} from './jql.js';

export { CustomFieldResolutionError, type CustomField } from './customFields.js';
export { BulkOperationError } from './bulk.js';
export { IssueRefreshError, SequenceError } from './issueOperations.js';

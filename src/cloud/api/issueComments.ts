import { type PageRequest, requestPages } from '#/core/pageRequest';
import { PageCommentSchema } from '../models/pageComment';
import type { Page } from '../models/page';
import { CommentSchema, type Comment } from '../models/comment';
import { PageOfCommentsSchema, type PageOfComments } from '../models/pageOfComments';
import type { GetCommentsByIds } from '../parameters/getCommentsByIds';
import type { GetComments } from '../parameters/getComments';
import type { AddComment } from '../parameters/addComment';
import type { GetComment } from '../parameters/getComment';
import type { LegacyUpdateComment, UpdateComment } from '../parameters/updateComment';
import type { DeleteComment } from '../parameters/deleteComment';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#pagination) list of comments
 * specified by a list of comment IDs.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Comments
 * are returned where the user:
 *
 * - Has _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   comment.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.
 */
export function getCommentsByIds(
  client: Client,
  parameters: GetCommentsByIds,
  options?: RequestOptions,
): PageRequest<Page<Comment>, 'values'> {
  return requestPages({
    method: 'getCommentsByIds',
    initial: parameters,
    key: 'values',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<Page<Comment>> = {
        url: '/rest/api/3/comment/list',
        method: 'POST',
        searchParams: {
          expand: parameters.expand,
        },
        body: {
          ids: parameters.ids,
        },
        schema: PageCommentSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns all comments for an issue.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** Comments
 * are included in the response where the user has:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   comment.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If the comment has visibility restrictions, belongs to the group or has the role visibility is role visibility is
 *   restricted to.
 */
export function getComments(
  client: Client,
  parameters: GetComments,
  options?: RequestOptions,
): PageRequest<PageOfComments, 'comments'> {
  return requestPages({
    method: 'getComments',
    initial: parameters,
    key: 'comments',
    strategy: 'startAt',
    fetchPage: async parameters => {
      const config: SendRequestOptions<PageOfComments> = {
        url: `/rest/api/3/issue/${parameters.issueIdOrKey}/comment`,
        method: 'GET',
        searchParams: {
          startAt: parameters.startAt,
          maxResults: parameters.maxResults,
          orderBy: parameters.orderBy,
          expand: parameters.expand,
        },
        schema: PageOfCommentsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Adds a comment to an issue.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ and _Add comments_ [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project
 *   that the issue containing the comment is in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function addComment(client: Client, parameters: AddComment, options?: RequestOptions): Promise<Comment> {
  if (typeof parameters.body === 'string') {
    const created = await client.sendRequest<{ id: string }>({
      url: `/rest/api/2/issue/${parameters.issueIdOrKey}/comment`,
      method: 'POST',
      body: {
        body: parameters.body,
        visibility: parameters.visibility,
      },
      signal: options?.signal,
    });

    return getComment(
      client,
      {
        issueIdOrKey: parameters.issueIdOrKey,
        id: created.id,
        expand: parameters.expand,
      },
      options,
    );
  }

  const config: SendRequestOptions<Comment> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/comment`,
    method: 'POST',
    searchParams: {
      expand: parameters.expand,
    },
    body: {
      author: parameters.author,
      body: parameters.body,
      created: parameters.created,
      id: parameters.id,
      jsdAuthorCanSeeRequest: parameters.jsdAuthorCanSeeRequest,
      jsdPublic: parameters.jsdPublic,
      properties: parameters.properties,
      renderedBody: parameters.renderedBody,
      self: parameters.self,
      updateAuthor: parameters.updateAuthor,
      updated: parameters.updated,
      visibility: parameters.visibility,
    },
    schema: CommentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns a comment.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the
 *   comment.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted
 *   to.
 */
export async function getComment(client: Client, parameters: GetComment, options?: RequestOptions): Promise<Comment> {
  const config: SendRequestOptions<Comment> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/comment/${parameters.id}`,
    method: 'GET',
    searchParams: {
      expand: parameters.expand,
    },
    schema: CommentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** @deprecated Pass body, visibility and properties directly alongside issueIdOrKey and id. */
export function updateComment(
  client: Client,
  parameters: LegacyUpdateComment,
  options?: RequestOptions,
): Promise<Comment>;
/**
 * Updates a comment.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue
 *   containing the comment is in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - _Edit all comments_[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any comment or _Edit
 *   own comments_ to update comment created by the user.
 * - If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted
 *   to.
 *
 * **WARNING:** Child comments inherit visibility from their parent comment. Attempting to update a child comment's
 * visibility will result in a 400 (Bad Request) error.
 */
export function updateComment(client: Client, parameters: UpdateComment, options?: RequestOptions): Promise<Comment>;
export async function updateComment(
  client: Client,
  parameters: UpdateComment,
  options?: RequestOptions,
): Promise<Comment> {
  const { body, properties, visibility } = parameters;
  const comment = {
    properties,
    visibility,
    ...(typeof body === 'string' || 'type' in body ? { body } : body),
  };

  if (typeof comment.body === 'string') {
    await client.sendRequest<unknown>({
      url: `/rest/api/2/issue/${parameters.issueIdOrKey}/comment/${parameters.id}`,
      method: 'PUT',
      searchParams: {
        notifyUsers: parameters.notifyUsers,
        overrideEditableFlag: parameters.overrideEditableFlag,
      },
      body: {
        body: comment.body,
        properties: comment.properties,
        visibility: comment.visibility,
      },
      signal: options?.signal,
    });

    return getComment(
      client,
      {
        issueIdOrKey: parameters.issueIdOrKey,
        id: parameters.id,
        expand: parameters.expand,
      },
      options,
    );
  }

  const config: SendRequestOptions<Comment> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/comment/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      notifyUsers: parameters.notifyUsers,
      overrideEditableFlag: parameters.overrideEditableFlag,
      expand: parameters.expand,
    },
    body: comment,
    schema: CommentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes a comment.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue
 *   containing the comment is in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - _Delete all comments_[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any comment or
 *   _Delete own comments_ to delete comment created by the user,
 * - If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted
 *   to.
 */
export async function deleteComment(
  client: Client,
  parameters: DeleteComment,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/comment/${parameters.id}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

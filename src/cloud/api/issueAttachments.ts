import { type PageRequest, requestPages } from '#/core/pageRequest';
import { AttachmentSettingsSchema, type AttachmentSettings } from '../models/attachmentSettings';
import { AttachmentMetadataSchema, type AttachmentMetadata } from '../models/attachmentMetadata';
import {
  AttachmentArchiveMetadataReadableSchema,
  type AttachmentArchiveMetadataReadable,
} from '../models/attachmentArchiveMetadataReadable';
import { AttachmentArchiveImplSchema, type AttachmentArchiveImpl } from '../models/attachmentArchiveImpl';
import { AttachmentSchema, type Attachment } from '../models/attachment';
import type { GetAttachmentContent } from '../parameters/getAttachmentContent';
import type { GetAttachmentThumbnail } from '../parameters/getAttachmentThumbnail';
import type { GetAttachment } from '../parameters/getAttachment';
import type { RemoveAttachment } from '../parameters/removeAttachment';
import type { GetReadableAttachmentArchiveMetadata } from '../parameters/getReadableAttachmentArchiveMetadata';
import type { GetRawAttachmentArchiveMetadata } from '../parameters/getRawAttachmentArchiveMetadata';
import type { AddAttachment } from '../parameters/addAttachment';
import {
  type Client,
  type RequestOptions,
  type SendRequestOptions,
  toFormDataFile,
  BufferSchema,
  type Buffer,
} from '#/core';
import { z } from 'zod';

/**
 * Returns the contents of an attachment. A `Range` header can be set to define a range of bytes within the attachment
 * to download. See the [HTTP Range header standard](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Range)
 * for details.
 *
 * To return a thumbnail of the attachment, use [Get attachment
 * thumbnail](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-attachment/#api-rest-api-3-attachment-thumbnail-id-get).
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** For the
 * issue containing the attachment:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If attachments are added in private comments, the comment-level restriction will be applied.
 */
export async function getAttachmentContent(
  client: Client,
  parameters: GetAttachmentContent,
  options?: RequestOptions,
): Promise<Buffer> {
  const config: SendRequestOptions<Buffer> = {
    url: `/rest/api/3/attachment/content/${parameters.id}`,
    method: 'GET',
    searchParams: {
      redirect: parameters.redirect,
    },
    schema: BufferSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the attachment settings, that is, whether attachments are enabled and the maximum attachment size allowed.
 *
 * Note that there are also [project permissions](https://confluence.atlassian.com/x/yodKLg) that restrict whether users
 * can create and delete attachments.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** None.
 */
export async function getAttachmentMeta(client: Client, options?: RequestOptions): Promise<AttachmentSettings> {
  const config: SendRequestOptions<AttachmentSettings> = {
    url: '/rest/api/3/attachment/meta',
    method: 'GET',
    schema: AttachmentSettingsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the thumbnail of an attachment.
 *
 * To return the attachment contents, use [Get attachment
 * content](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-attachment/#api-rest-api-3-attachment-content-id-get).
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** For the
 * issue containing the attachment:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If attachments are added in private comments, the comment-level restriction will be applied.
 */
export async function getAttachmentThumbnail(
  client: Client,
  parameters: GetAttachmentThumbnail,
  options?: RequestOptions,
): Promise<Buffer> {
  const config: SendRequestOptions<Buffer> = {
    url: `/rest/api/3/attachment/thumbnail/${parameters.id}`,
    method: 'GET',
    searchParams: {
      redirect: parameters.redirect,
      fallbackToDefault: parameters.fallbackToDefault,
      width: parameters.width,
      height: parameters.height,
    },
    schema: BufferSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the metadata for an attachment. Note that the attachment itself is not returned.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If attachments are added in private comments, the comment-level restriction will be applied.
 */
export async function getAttachment(
  client: Client,
  parameters: GetAttachment,
  options?: RequestOptions,
): Promise<AttachmentMetadata> {
  const config: SendRequestOptions<AttachmentMetadata> = {
    url: `/rest/api/3/attachment/${parameters.id}`,
    method: 'GET',
    schema: AttachmentMetadataSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deletes an attachment from an issue.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** For the
 * project holding the issue containing the attachment:
 *
 * - _Delete own attachments_ [project permission](https://confluence.atlassian.com/x/yodKLg) to delete an attachment
 *   created by the calling user.
 * - _Delete all attachments_ [project permission](https://confluence.atlassian.com/x/yodKLg) to delete an attachment
 *   created by any user.
 */
export async function removeAttachment(
  client: Client,
  parameters: RemoveAttachment,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/3/attachment/${parameters.id}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Returns the metadata for the contents of an attachment, if it is an archive, and metadata for the attachment itself.
 * For example, if the attachment is a ZIP archive, then information about the files in the archive is returned and
 * metadata for the ZIP archive. Currently, only the ZIP archive format is supported.
 *
 * Use this operation to retrieve data that is presented to the user, as this operation returns the metadata for the
 * attachment itself, such as the attachment's ID and name. Otherwise, use [ Get contents metadata for an expanded
 * attachment](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-attachment/#api-rest-api-3-attachment-id-expand-raw-get),
 * which only returns the metadata for the attachment's contents.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** For the
 * issue containing the attachment:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If attachments are added in private comments, the comment-level restriction will be applied.
 *
 * @experimental
 */
export function getReadableAttachmentArchiveMetadata(
  client: Client,
  parameters: GetReadableAttachmentArchiveMetadata,
  options?: RequestOptions,
): PageRequest<AttachmentArchiveMetadataReadable, 'entries'> {
  return requestPages({
    method: 'getReadableAttachmentArchiveMetadata',
    initial: parameters,
    key: 'entries',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<AttachmentArchiveMetadataReadable> = {
        url: `/rest/api/3/attachment/${parameters.id}/expand/human`,
        method: 'GET',
        schema: AttachmentArchiveMetadataReadableSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Returns the metadata for the contents of an attachment, if it is an archive. For example, if the attachment is a ZIP
 * archive, then information about the files in the archive is returned. Currently, only the ZIP archive format is
 * supported.
 *
 * Use this operation if you are processing the data without presenting it to the user, as this operation only returns
 * the metadata for the contents of the attachment. Otherwise, to retrieve data to present to the user, use [ Get all
 * metadata for an expanded
 * attachment](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-attachment/#api-rest-api-3-attachment-id-expand-human-get)
 * which also returns the metadata for the attachment itself, such as the attachment's ID and name.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:** For the
 * issue containing the attachment:
 *
 * - _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is
 *   in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 * - If attachments are added in private comments, the comment-level restriction will be applied.
 *
 * @experimental
 */
export function getRawAttachmentArchiveMetadata(
  client: Client,
  parameters: GetRawAttachmentArchiveMetadata,
  options?: RequestOptions,
): PageRequest<AttachmentArchiveImpl, 'entries'> {
  return requestPages({
    method: 'getRawAttachmentArchiveMetadata',
    initial: parameters,
    key: 'entries',
    strategy: 'single',
    fetchPage: async parameters => {
      const config: SendRequestOptions<AttachmentArchiveImpl> = {
        url: `/rest/api/3/attachment/${parameters.id}/expand/raw`,
        method: 'GET',
        schema: AttachmentArchiveImplSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Adds one or more attachments to an issue.
 *
 * This operation can be accessed anonymously.
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required:**
 *
 * - _Browse Projects_ and _Create attachments_ [ project permission](https://confluence.atlassian.com/x/yodKLg) for the
 *   project that the issue is in.
 * - If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission
 *   to view the issue.
 */
export async function addAttachment(
  client: Client,
  parameters: AddAttachment,
  options?: RequestOptions,
): Promise<Attachment[]> {
  const formData = new FormData();
  const items = Array.isArray(parameters.attachments) ? parameters.attachments : [parameters.attachments];

  for (const attachment of items) {
    formData.append('file', await toFormDataFile(attachment), attachment.filename);
  }

  const config: SendRequestOptions<Attachment[]> = {
    url: `/rest/api/3/issue/${parameters.issueIdOrKey}/attachments`,
    method: 'POST',
    headers: {
      'X-Atlassian-Token': 'no-check',
    },
    body: formData,
    schema: z.array(AttachmentSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

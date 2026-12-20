import { z } from 'zod';

/** @experimental */
export const GetReadableAttachmentArchiveMetadataSchema = z.object({
  /** The ID of the attachment. */
  id: z.string(),
});

/** @experimental */
export type GetReadableAttachmentArchiveMetadata = z.input<typeof GetReadableAttachmentArchiveMetadataSchema>;

import { z } from 'zod';

/** @experimental */
export const GetRawAttachmentArchiveMetadataSchema = z.object({
  /** The ID of the attachment. */
  id: z.string(),
});

/** @experimental */
export type GetRawAttachmentArchiveMetadata = z.input<typeof GetRawAttachmentArchiveMetadataSchema>;

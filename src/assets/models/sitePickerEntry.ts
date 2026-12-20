import { z } from 'zod';
import { apiObject } from '#/core';

/** Site metadata for a Project attribute. This response object is not a request-body property. */
export const SitePickerEntrySchema = apiObject({
  /** The configured site cloud ID. An empty string when site metadata is masked. */
  siteCloudId: z.string(),
  /** The resolved site URL. Omitted when metadata is masked or the URL is unavailable. */
  displayUrl: z.string().optional(),
  /**
   * The resolved site name, or a localized Unknown site label when metadata is masked. Omitted when no name can be
   * resolved.
   */
  displayName: z.string().optional(),
});

export type SitePickerEntry = z.infer<typeof SitePickerEntrySchema>;

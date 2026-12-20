import { z } from 'zod';

/** @experimental */
export const GetAuditEntriesSchema = z.object({
  /** The optional external account ID used to restrict the entries returned. */
  userAccountId: z.string().optional(),
  /** The token returned by a previous response to retrieve the next page. */
  nextPageToken: z.string().optional(),
  /** The maximum number of entries to return, from 1 to 100 and defaulting to 50. */
  maxResults: z.number().optional(),
});

/** @experimental */
export type GetAuditEntries = z.input<typeof GetAuditEntriesSchema>;

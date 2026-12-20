import { z } from 'zod';

/** @experimental */
export const GetFieldProjectAssociationsSchema = z.object({
  /** The ID of the field, for example `customfield_10000`. */
  fieldId: z.string(),
  /** The index of the first item to return in a page of results (page offset). */
  startAt: z.number().optional(),
  /** The maximum number of items to return per page. */
  maxResults: z.number().optional(),
});

/** @experimental */
export type GetFieldProjectAssociations = z.input<typeof GetFieldProjectAssociationsSchema>;

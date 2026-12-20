import { z } from 'zod';

/** @experimental */
export const SearchFieldAssociationSchemeFieldsSchema = z.object({
  /** The starting index of the returned fields. Base index: 0. */
  startAt: z.number().optional(),
  /** The maximum number of fields to return per page, maximum allowed value is 100. */
  maxResults: z.number().optional(),
  /** The field IDs to filter by, if empty then all fields belonging to a field association scheme will be returned */
  fieldId: z.array(z.string()).optional(),
  /** The scheme ID to search for child fields */
  id: z.number(),
});

/** @experimental */
export type SearchFieldAssociationSchemeFields = z.input<typeof SearchFieldAssociationSchemeFieldsSchema>;

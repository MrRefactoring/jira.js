import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Project search results for field association scheme.
 *
 * @experimental
 */
export const FieldAssociationSchemeProjectSearchResultSchema = apiObject({
  avatarUrls: z.record(z.string(), z.string()).optional(),
  deleted: z.boolean().optional(),
  id: z.string().optional(),
  key: z.string().optional(),
  name: z.string().optional(),
});

/** @experimental */
export type FieldAssociationSchemeProjectSearchResult = z.infer<typeof FieldAssociationSchemeProjectSearchResultSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** The meter list isn't paginated, so it has only self. */
export const MeterCatalogLinksSchema = apiObject({
  /** Relative path for this request, including the key filter when present. */
  self: z.string(),
});

export type MeterCatalogLinks = z.infer<typeof MeterCatalogLinksSchema>;

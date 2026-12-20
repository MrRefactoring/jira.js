import { z } from 'zod';
import { apiObject } from '#/core';

export const MeterListLinksSchema = apiObject({
  /** Relative path for this request. */
  self: z.string(),
  /**
   * Relative next-page path with only the `cursor` query parameter; the cursor carries the page size. May be present
   * after a short or empty page; continue until absent.
   */
  next: z.string().optional(),
  /** Relative previous-page path, when supported; otherwise omitted. */
  prev: z.string().optional(),
});

export type MeterListLinks = z.infer<typeof MeterListLinksSchema>;

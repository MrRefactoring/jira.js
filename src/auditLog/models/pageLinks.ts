import { z } from 'zod';
import { apiObject } from '#/core';

export const PageLinksSchema = apiObject({
  /** Absolute public API URL for the current page. */
  self: z.url(),
  /** Absolute public API URL for the previous page. */
  prev: z.url().nullish(),
  /** Absolute public API URL for the next page. */
  next: z.url().nullish(),
});

export type PageLinks = z.infer<typeof PageLinksSchema>;

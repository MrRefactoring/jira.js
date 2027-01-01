import { z } from 'zod';
import { apiObject } from '#/core';

/** Resource links that are included when available. */
export const ApiLinksSchema = apiObject({
  /** Canonical API URL for the resource. */
  self: z.string().nullish(),
  /**
   * Alternate destination URL for the resource. This link is not currently returned for events in asynchronous query
   * results.
   */
  alt: z.string().nullish(),
});

export type ApiLinks = z.infer<typeof ApiLinksSchema>;

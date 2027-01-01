import { z } from 'zod';
import { apiObject } from '#/core';

export const SelfLinkSchema = apiObject({
  /**
   * Absolute public API URL for this resource or collection at the canonical or site gateway entry point used by the
   * request.
   */
  self: z.url(),
});

export type SelfLink = z.infer<typeof SelfLinkSchema>;

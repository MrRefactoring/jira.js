import { z } from 'zod';
import { apiObject } from '#/core';

export const EventActionAttributesSchema = apiObject({
  /** Localized action name, or an empty string when no label is registered. */
  displayName: z.string(),
  /** Localized filter-group names; may be empty. */
  groupDisplayNames: z.array(z.string()),
});

export type EventActionAttributes = z.infer<typeof EventActionAttributesSchema>;

import { z } from 'zod';

/** @experimental */
export const UnassignPrioritySchemeSchema = z.object({
  /** Object that contains an id of the scheme */
  schemeId: z.number(),
  /** Key or id of the project */
  projectKeyOrId: z.string(),
});

/** @experimental */
export type UnassignPriorityScheme = z.input<typeof UnassignPrioritySchemeSchema>;

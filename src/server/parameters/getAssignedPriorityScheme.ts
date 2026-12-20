import { z } from 'zod';

/** @experimental */
export const GetAssignedPrioritySchemeSchema = z.object({
  /** Key or id of the project */
  projectKeyOrId: z.string(),
});

/** @experimental */
export type GetAssignedPriorityScheme = z.input<typeof GetAssignedPrioritySchemeSchema>;

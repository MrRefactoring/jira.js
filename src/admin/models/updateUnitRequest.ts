import { z } from 'zod';
import { apiObject } from '#/core';

export const UpdateUnitRequestSchema = apiObject({
  /**
   * The new unit name. Must be unique among all units in the organization. Must start and end with an alphanumeric
   * character, and contain only alphanumeric characters, spaces, and hyphens.
   */
  name: z.string().max(60, 'name must be at most 60 characters').optional(),
  /** The new unit description. Max length 350 characters. */
  description: z.string().max(350, 'description must be at most 350 characters').optional(),
});

export type UpdateUnitRequest = z.infer<typeof UpdateUnitRequestSchema>;

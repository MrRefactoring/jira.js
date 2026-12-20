import { z } from 'zod';
import { apiObject } from '#/core';

export const UnitSchema = apiObject({
  /**
   * Your unit has a unique ID. Find this ID in your Atlassian Administration URL when viewing the unit’s details. This
   * ID is also returned by the jobs API after successfully creating a unit.
   */
  id: z.string(),
  /**
   * The new unit name. Must start and end with an alphanumeric character, and contain only alphanumeric characters,
   * spaces, and hyphens. Min length 3, max length 60 characters.
   */
  name: z.string(),
  /** The new unit description. Max length 350 characters. */
  description: z.string().optional(),
});

export type Unit = z.infer<typeof UnitSchema>;

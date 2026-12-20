import { z } from 'zod';

export const GetUnitSchema = z.object({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  /**
   * Your unit has a unique ID. Find this ID in your Atlassian Administration URL when viewing the unit’s details. This
   * ID is also returned by the jobs API after successfully creating a unit.
   */
  unitId: z.string(),
});

export type GetUnit = z.input<typeof GetUnitSchema>;

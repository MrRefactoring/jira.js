import { z } from 'zod';
import { apiObject } from '#/core';

/** The job result when the request succeeds, or null otherwise. */
export const UnitCreateResultSchema = apiObject({
  /**
   * Your unit has a unique ID. Find this ID in your Atlassian Administration URL when viewing the unit’s details. This
   * ID is also returned by the jobs API after successfully creating a unit.
   */
  unitId: z.string(),
});

export type UnitCreateResult = z.infer<typeof UnitCreateResultSchema>;

import { z } from 'zod';
import { openEnum } from '#/core';

export const GetUnitsSchema = z.object({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  /** A name search key. Used to filter the list of units. Units are matched by partial name, ie. _<search term>_ */
  name: z.string().optional(),
  /** The page token cursor indicating a page of units to retrieve. This token is provided in previous responses. */
  cursor: z.string().optional(),
  /** The number of units to include in a page. Maximum 100. Defaults to 20. */
  limit: z.number().optional(),
  /** Sorts the results in ascending (a-z) or descending (z-a) order by unit name. */
  sort: openEnum(['ascending', 'descending']).optional(),
});

export type GetUnits = z.input<typeof GetUnitsSchema>;

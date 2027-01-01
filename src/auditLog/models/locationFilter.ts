import { z } from 'zod';
import { apiObject } from '#/core';

export const LocationFilterSchema = apiObject({
  /** City name. */
  city: z.string().optional(),
  /** Region or first-level administrative area name. */
  regionName: z.string().optional(),
  /** Country name. */
  countryName: z.string().optional(),
});

export type LocationFilter = z.infer<typeof LocationFilterSchema>;

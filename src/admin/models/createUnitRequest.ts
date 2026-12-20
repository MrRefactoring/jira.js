import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

export const CreateUnitRequestSchema = apiObject({
  /**
   * The unit name. Must be unique among all units in the organization. Must start and end with an alphanumeric
   * character, and contain only alphanumeric characters, spaces, and hyphens.
   */
  name: z.string().max(60, 'name must be at most 60 characters'),
  /** The unit description. Use this field to describe what your unit is used for. Max length 350 characters. */
  description: z.string().max(350, 'description must be at most 350 characters').optional(),
  /**
   * The unit's data residency setting. If you omit `dataResidency`, the unit is created with the `global` realm. If you
   * include it, you must specify `realm`.
   */
  dataResidency: apiObject({
    /** The data residency realm for the unit. */
    realm: openEnum(['global', 'us', 'eu', 'au', 'de', 'ca', 'sg', 'gb', 'jp', 'ch', 'in', 'kr']),
  }).optional(),
});

export type CreateUnitRequest = z.infer<typeof CreateUnitRequestSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';
import { OldToNewSecurityLevelMappingsSchema } from './oldToNewSecurityLevelMappings';

/**
 * Issue security scheme, project, and remapping details.
 *
 * @experimental
 */
export const AssociateSecuritySchemeWithProjectDetailsSchema = apiObject({
  /** The list of scheme levels which should be remapped to new levels of the issue security scheme. */
  oldToNewSecurityLevelMappings: z.array(OldToNewSecurityLevelMappingsSchema).optional(),
  /** The ID of the project. */
  projectId: z.string(),
  /** The ID of the issue security scheme. Providing null will clear the association with the issue security scheme. */
  schemeId: z.string(),
});

/** @experimental */
export type AssociateSecuritySchemeWithProjectDetails = z.infer<typeof AssociateSecuritySchemeWithProjectDetailsSchema>;

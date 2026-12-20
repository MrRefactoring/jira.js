import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * The list of work type-specific parameter overrides, may be empty if only default parameters are being updated
 *
 * @experimental
 */
export const FieldsSchemeItemWorkTypeParameterSchema = apiObject({
  /** The custom description for the field for this work type, null to use default or preserve current */
  description: z.string().optional(),
  /** Whether the field is required for this work type, null to use default or preserve current */
  isRequired: z.boolean().optional(),
  /** The renderer type for the field for this work type, null to use default or preserve current */
  rendererType: openEnum(['jira-text-renderer', 'atlassian-wiki-renderer']).optional(),
  /** The ID of the work type (issue type) for which these parameters apply */
  workTypeId: z.number().optional(),
});

/** @experimental */
export type FieldsSchemeItemWorkTypeParameter = z.infer<typeof FieldsSchemeItemWorkTypeParameterSchema>;

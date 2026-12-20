import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Details about an project using security scheme mapping.
 *
 * @experimental
 */
export const IssueSecuritySchemeToProjectMappingSchema = apiObject({
  issueSecuritySchemeId: z.string().optional(),
  projectId: z.string().optional(),
});

/** @experimental */
export type IssueSecuritySchemeToProjectMapping = z.infer<typeof IssueSecuritySchemeToProjectMappingSchema>;

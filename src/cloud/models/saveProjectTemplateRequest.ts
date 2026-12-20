import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { CustomTemplateOptionsSchema } from './customTemplateOptions';

/**
 * The request details to generate template from a project
 *
 * @experimental
 */
export const SaveProjectTemplateRequestSchema = apiObject({
  /** The ID of the target project */
  projectId: z.number().optional(),
  templateGenerationOptions: CustomTemplateOptionsSchema.optional(),
  /** The type of the template: LIVE | SNAPSHOT */
  templateType: openEnum(['LIVE', 'SNAPSHOT']).optional(),
});

/** @experimental */
export type SaveProjectTemplateRequest = z.infer<typeof SaveProjectTemplateRequestSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';
import { SaveProjectTemplateRequestSchema } from './saveProjectTemplateRequest';

/**
 * Request to save a custom template
 *
 * @experimental
 */
export const SaveTemplateRequestSchema = apiObject({
  /** The description of the template */
  templateDescription: z.string().max(150, 'templateDescription must be at most 150 characters').optional(),
  templateFromProjectRequest: SaveProjectTemplateRequestSchema.optional(),
  /** The name of the template */
  templateName: z.string().max(50, 'templateName must be at most 50 characters').optional(),
});

/** @experimental */
export type SaveTemplateRequest = z.infer<typeof SaveTemplateRequestSchema>;

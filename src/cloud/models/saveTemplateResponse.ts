import type { z } from 'zod';
import { apiObject } from '#/core';
import { ProjectTemplateKeySchema } from './projectTemplateKey';

/** @experimental */
export const SaveTemplateResponseSchema = apiObject({
  projectTemplateKey: ProjectTemplateKeySchema.optional(),
});

/** @experimental */
export type SaveTemplateResponse = z.infer<typeof SaveTemplateResponseSchema>;

import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ProjectTemplateKeySchema = apiObject({
  key: z.string().optional(),
  uuid: z.string().optional(),
});

/** @experimental */
export type ProjectTemplateKey = z.infer<typeof ProjectTemplateKeySchema>;

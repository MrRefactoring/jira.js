import { z } from 'zod';
import { SaveTemplateRequestSchema } from '../models';

/** @experimental */
export const SaveTemplateSchema = z.object(SaveTemplateRequestSchema.shape);

/** @experimental */
export type SaveTemplate = z.input<typeof SaveTemplateSchema>;

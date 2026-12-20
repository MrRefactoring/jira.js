import { z } from 'zod';
import { EditTemplateRequestSchema } from '../models';

/** @experimental */
export const EditTemplateSchema = z.object(EditTemplateRequestSchema.shape);

/** @experimental */
export type EditTemplate = z.input<typeof EditTemplateSchema>;

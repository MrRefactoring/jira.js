import { z } from 'zod';
import { ReorderIssueResolutionsRequestSchema } from '../models';

/** @experimental */
export const MoveResolutionsSchema = z.object(ReorderIssueResolutionsRequestSchema.shape);

/** @experimental */
export type MoveResolutions = z.input<typeof MoveResolutionsSchema>;

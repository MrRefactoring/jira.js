import { z } from 'zod';
import { BulkEditShareableEntityRequestSchema } from '../models';

/** @experimental */
export const BulkEditDashboardsSchema = z.object(BulkEditShareableEntityRequestSchema.shape);

/** @experimental */
export type BulkEditDashboards = z.input<typeof BulkEditDashboardsSchema>;

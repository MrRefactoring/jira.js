import { z } from 'zod';
import { DashboardGadgetUpdateRequestSchema } from '../models';

/** @experimental */
export const UpdateGadgetSchema = z.object(DashboardGadgetUpdateRequestSchema.shape).extend({
  /** The ID of the dashboard. */
  dashboardId: z.number(),
  /** The ID of the gadget. */
  gadgetId: z.number(),
});

/** @experimental */
export type UpdateGadget = z.input<typeof UpdateGadgetSchema>;

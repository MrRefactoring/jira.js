import { z } from 'zod';
import { DashboardGadgetSettingsSchema } from '../models';

/** @experimental */
export const AddGadgetSchema = z.object(DashboardGadgetSettingsSchema.shape).extend({
  /** The ID of the dashboard. */
  dashboardId: z.number(),
});

/** @experimental */
export type AddGadget = z.input<typeof AddGadgetSchema>;

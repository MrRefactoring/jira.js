import { z } from 'zod';

/** @experimental */
export const RemoveGadgetSchema = z.object({
  /** The ID of the dashboard. */
  dashboardId: z.number(),
  /** The ID of the gadget. */
  gadgetId: z.number(),
});

/** @experimental */
export type RemoveGadget = z.input<typeof RemoveGadgetSchema>;

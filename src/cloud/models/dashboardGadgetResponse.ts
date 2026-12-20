import { z } from 'zod';
import { apiObject } from '#/core';
import { DashboardGadgetSchema } from './dashboardGadget';

/**
 * The list of gadgets on the dashboard.
 *
 * @experimental
 */
export const DashboardGadgetResponseSchema = apiObject({
  /** The list of gadgets. */
  gadgets: z.array(DashboardGadgetSchema),
});

/** @experimental */
export type DashboardGadgetResponse = z.infer<typeof DashboardGadgetResponseSchema>;

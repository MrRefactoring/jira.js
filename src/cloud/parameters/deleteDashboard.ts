import { z } from 'zod';

/** @experimental */
export const DeleteDashboardSchema = z.object({
  /** The ID of the dashboard. */
  id: z.string(),
});

/** @experimental */
export type DeleteDashboard = z.input<typeof DeleteDashboardSchema>;

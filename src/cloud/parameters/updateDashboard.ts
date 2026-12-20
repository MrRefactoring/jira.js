import { z } from 'zod';
import { DashboardDetailsSchema } from '../models';

/** @experimental */
export const UpdateDashboardSchema = z.object(DashboardDetailsSchema.shape).extend({
  /** The ID of the dashboard to update. */
  id: z.string(),
  /**
   * Whether admin level permissions are used. It should only be true if the user has _Administer Jira_ [global
   * permission](https://confluence.atlassian.com/x/x4dKLg)
   */
  extendAdminPermissions: z.boolean().optional(),
});

/** @experimental */
export type UpdateDashboard = z.input<typeof UpdateDashboardSchema>;

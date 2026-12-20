import { z } from 'zod';
import { DashboardDetailsSchema } from '../models';

/** @experimental */
export const CopyDashboardSchema = z.object(DashboardDetailsSchema.shape).extend({
  id: z.string(),
  /**
   * Whether admin level permissions are used. It should only be true if the user has _Administer Jira_ [global
   * permission](https://confluence.atlassian.com/x/x4dKLg)
   */
  extendAdminPermissions: z.boolean().optional(),
});

/** @experimental */
export type CopyDashboard = z.input<typeof CopyDashboardSchema>;

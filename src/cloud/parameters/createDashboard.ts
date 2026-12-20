import { z } from 'zod';
import { DashboardDetailsSchema } from '../models';

/** @experimental */
export const CreateDashboardSchema = z.object(DashboardDetailsSchema.shape).extend({
  /**
   * Whether admin level permissions are used. It should only be true if the user has _Administer Jira_ [global
   * permission](https://confluence.atlassian.com/x/x4dKLg)
   */
  extendAdminPermissions: z.boolean().optional(),
});

/** @experimental */
export type CreateDashboard = z.input<typeof CreateDashboardSchema>;

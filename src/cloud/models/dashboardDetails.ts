import { z } from 'zod';
import { apiObject } from '#/core';
import { SharePermissionSchema } from './sharePermission';

/**
 * Details of a dashboard.
 *
 * @experimental
 */
export const DashboardDetailsSchema = apiObject({
  /** The description of the dashboard. */
  description: z.string().optional(),
  /** The edit permissions for the dashboard. */
  editPermissions: z.array(SharePermissionSchema),
  /** The name of the dashboard. */
  name: z.string(),
  /** The share permissions for the dashboard. */
  sharePermissions: z.array(SharePermissionSchema),
});

/** @experimental */
export type DashboardDetails = z.infer<typeof DashboardDetailsSchema>;

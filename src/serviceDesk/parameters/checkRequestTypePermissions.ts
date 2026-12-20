import { z } from 'zod';
import { RequestTypePermissionCheckRequestSchema } from '../models';

/** @experimental */
export const CheckRequestTypePermissionsSchema = z.object(RequestTypePermissionCheckRequestSchema.shape).extend({
  serviceDeskId: z.string(),
});

/** @experimental */
export type CheckRequestTypePermissions = z.input<typeof CheckRequestTypePermissionsSchema>;

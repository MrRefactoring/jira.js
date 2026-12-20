import { z } from 'zod';
import { apiObject } from '#/core';
import { requiredInResponse } from '#/core/compatibility';
import { PermissionHolderSchema } from './permissionHolder';

/**
 * Issue security level member.
 *
 * @experimental
 */
export const SecurityLevelMemberSchema = apiObject({
  holder: requiredInResponse(PermissionHolderSchema),
  /** The ID of the issue security level member. */
  id: z.string(),
  /** The ID of the issue security level. */
  issueSecurityLevelId: z.string(),
  /** The ID of the issue security scheme. */
  issueSecuritySchemeId: z.string(),
  managed: z.boolean().optional(),
});

/** @experimental */
export type SecurityLevelMember = z.infer<typeof SecurityLevelMemberSchema>;

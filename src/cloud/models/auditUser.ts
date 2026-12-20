import { z } from 'zod';
import { apiObject } from '#/core';
import { AuditUserAvatarUrlsSchema } from './auditUserAvatarUrls';

/** @experimental */
export const AuditUserSchema = apiObject({
  accountId: z.string().optional(),
  active: z.boolean().optional(),
  avatarUrls: AuditUserAvatarUrlsSchema.optional(),
  displayName: z.string().optional(),
  key: z.string().optional(),
  name: z.string().optional(),
  self: z.url().optional(),
});

/** @experimental */
export type AuditUser = z.infer<typeof AuditUserSchema>;

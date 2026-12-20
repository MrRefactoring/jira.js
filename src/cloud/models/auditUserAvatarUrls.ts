import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const AuditUserAvatarUrlsSchema = apiObject({
  '16x16': z.url().optional(),
  '24x24': z.url().optional(),
  '32x32': z.url().optional(),
  '48x48': z.url().optional(),
});

/** @experimental */
export type AuditUserAvatarUrls = z.infer<typeof AuditUserAvatarUrlsSchema>;

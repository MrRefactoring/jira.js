import { z } from 'zod';
import { apiObject } from '#/core';
import { AuditUserSchema } from './auditUser';

/** @experimental */
export const AuditEntrySchema = apiObject({
  caller: z.string().optional(),
  createdAt: z.string().optional(),
  filterId: z.string().optional(),
  jql: z.string().optional(),
  requestUrl: z.string().optional(),
  user: AuditUserSchema.optional(),
  userAgent: z.string().optional(),
  validationMessage: z.string().optional(),
});

/** @experimental */
export type AuditEntry = z.infer<typeof AuditEntrySchema>;

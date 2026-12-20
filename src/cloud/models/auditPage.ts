import { z } from 'zod';
import { apiObject } from '#/core';
import { AuditEntrySchema } from './auditEntry';

/** @experimental */
export const AuditPageSchema = apiObject({
  entries: z.array(AuditEntrySchema).optional(),
  isLast: z.boolean().optional(),
  nextPageToken: z.string().nullish(),
  nextPageURL: z.string().optional(),
});

/** @experimental */
export type AuditPage = z.infer<typeof AuditPageSchema>;

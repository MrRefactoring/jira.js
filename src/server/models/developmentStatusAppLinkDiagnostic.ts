import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusAppLinkDiagnosticSchema = apiObject({
  name: z.string().optional(),
  type: z.string().optional(),
  icon: z.string().optional(),
  supportedVersion: z.boolean().optional(),
  accessible: z.boolean().optional(),
  inboundStatus: z.string().optional(),
  outboundStatus: z.string().optional(),
  local2LOConfigured: z.string().optional(),
  remote2LOConfigured: z.string().optional(),
  working: z.boolean().optional(),
});

/** @experimental */
export type DevelopmentStatusAppLinkDiagnostic = z.infer<typeof DevelopmentStatusAppLinkDiagnosticSchema>;

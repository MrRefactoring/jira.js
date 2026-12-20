import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusAppLinkDiagnosticSchema } from './developmentStatusAppLinkDiagnostic';
import { DevelopmentStatusAccountDiagnosticSchema } from './developmentStatusAccountDiagnostic';

/** @experimental */
export const DevelopmentStatusDiagnosticsSchema = apiObject({
  appLinkDiagnosticResults: z.array(DevelopmentStatusAppLinkDiagnosticSchema).optional(),
  dvcsDiagnosticResult: apiObject({
    dvcsAccountDiagnosticResults: z.array(DevelopmentStatusAccountDiagnosticSchema).optional(),
  }).optional(),
  devToolsDocoUrl: z.string().optional(),
});

/** @experimental */
export type DevelopmentStatusDiagnostics = z.infer<typeof DevelopmentStatusDiagnosticsSchema>;

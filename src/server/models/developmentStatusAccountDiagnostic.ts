import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusAccountDiagnosticSchema = apiObject({
  name: z.string().optional(),
  dvcsType: z.string().optional(),
  hasRepos: z.boolean().optional(),
  hasLinkedRepos: z.boolean().optional(),
});

/** @experimental */
export type DevelopmentStatusAccountDiagnostic = z.infer<typeof DevelopmentStatusAccountDiagnosticSchema>;

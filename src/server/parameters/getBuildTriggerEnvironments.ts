import { z } from 'zod';

/** @experimental */
export const GetBuildTriggerEnvironmentsSchema = z.object({
  appLinkId: z.string(),
});

/** @experimental */
export type GetBuildTriggerEnvironments = z.input<typeof GetBuildTriggerEnvironmentsSchema>;

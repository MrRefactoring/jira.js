import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusEnvironmentSchema = apiObject({
  environmentId: z.number().optional(),
  environmentKey: z.string().optional(),
  environmentName: z.string().optional(),
});

/** @experimental */
export type DevelopmentStatusEnvironment = z.infer<typeof DevelopmentStatusEnvironmentSchema>;

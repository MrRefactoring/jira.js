import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusEnvironmentSchema } from './developmentStatusEnvironment';

/** @experimental */
export const DevelopmentStatusDeploymentProjectSchema = apiObject({
  projectId: z.number().optional(),
  projectKey: z.string().optional(),
  projectName: z.string().optional(),
  environmentList: z.array(DevelopmentStatusEnvironmentSchema).optional(),
});

/** @experimental */
export type DevelopmentStatusDeploymentProject = z.infer<typeof DevelopmentStatusDeploymentProjectSchema>;
